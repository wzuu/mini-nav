import { test } from 'node:test'
import assert from 'node:assert/strict'
import worker from './cards.mjs'

const origin = 'https://wzuu.github.io'
const url = 'https://cards.3kkk.cn/api/v1/suggest'
const env = { SUGGEST_LIMIT: { limit: async () => ({ success: true }) } }
function post(body, options = {}) {
  return new Request(url, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', ...options },
    body: JSON.stringify(body),
  })
}

test('rejects unsupported requests before forwarding', async (t) => {
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({}))
  for (const [request, status] of [
    [new Request(url, { method: 'OPTIONS', headers: { Origin: origin } }), 204],
    [new Request(url, { headers: { Origin: origin } }), 405],
    [new Request(url + '?q=test'), 404],
    [post({ q: 'test' }, { Origin: 'https://example.org' }), 403],
    [post({ q: 'test' }, { 'Content-Type': 'text/plain' }), 415],
    [post({ q: ' ' }), 400],
    [post({ q: 'test', extra: true }), 400],
    [post({ q: 'a'.repeat(161) }), 400],
    [post({ q: 'x'.repeat(4096) }), 413],
  ])
    assert.equal((await worker.fetch(request, env)).status, status)
  const denied = { ...env, SUGGEST_LIMIT: { limit: async () => ({ success: false }) } }
  assert.equal((await worker.fetch(post({ q: 'test' }), denied)).status, 429)
  assert.equal((await worker.fetch(new Request(new URL('cards', url)), env)).status, 404)
  assert.equal(upstream.mock.callCount(), 0)
})

test('does not expose upstream error details or redirects', async (t) => {
  t.mock.method(
    globalThis,
    'fetch',
    async () => new Response('private', { status: 302, headers: { Location: 'https://example.org' } }),
  )
  const result = await worker.fetch(post({ q: 'test' }), env)
  assert.equal(result.status, 502)
  assert.equal(result.headers.get('Location'), null)
  assert.doesNotMatch(await result.text(), /private/)
})

test('Baidu only receives the query with no credentials', async (t) => {
  const upstream = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({
      g: ['北京', '北京天气', '北京天气', null, '北京旅游', '北京大学', '北京地图', '北京时间', '北京站'].map(
        (q) => ({ q }),
      ),
    }),
  )
  const response = await worker.fetch(post({ q: '北京' }), env)
  assert.deepEqual((await response.json()).words, [
    '北京天气',
    '北京旅游',
    '北京大学',
    '北京地图',
    '北京时间',
  ])
  const [target, init] = upstream.mock.calls[0].arguments
  assert.equal(target.origin, 'https://www.baidu.com')
  assert.equal(target.searchParams.get('wd'), '北京')
  assert.equal(init.headers, undefined)
  assert.equal(init.redirect, 'manual')
})
