import { test } from 'node:test'
import assert from 'node:assert/strict'
import worker from './cards.mjs'

const origin = 'https://wzuu.github.io'
const url = 'https://cards.3kkk.cn/api/v1/cards'
const env = { ZHIYI_KEY: 'test-only', LIMIT: { limit: async () => ({ success: true }) } }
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
  const denied = { ...env, LIMIT: { limit: async () => ({ success: false }) } }
  assert.equal((await worker.fetch(post({ q: 'test' }), denied)).status, 429)
  assert.equal((await worker.fetch(post({ q: 'test' }), {})).status, 503)
  assert.equal(upstream.mock.callCount(), 0)
})

test('pins upstream, strips caller headers and preserves card fields', async (t) => {
  const data = { ok: true, q: 'test', cards: [{ type: 'future', newField: 1 }], notes: [] }
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json(data))
  const request = post({ q: ' test ' }, { Authorization: 'untrusted', 'X-Client-Domain': 'example.org' })
  const result = await worker.fetch(request, env)
  assert.deepEqual(await result.json(), data)
  assert.equal(result.headers.get('Access-Control-Allow-Origin'), origin)
  assert.equal(result.headers.get('Cache-Control'), 'no-store')
  const [target, init] = upstream.mock.calls[0].arguments
  assert.equal(target, 'https://3kkk.cn/api/v1/cards')
  assert.equal(init.redirect, 'manual')
  assert.equal(init.headers.Authorization, 'Bearer test-only')
  assert.equal(init.headers['X-Client-Domain'], 'wzuu.github.io')
  assert.deepEqual(JSON.parse(init.body), { q: 'test' })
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

test('Baidu only receives the query with no credentials and has a separate quota', async (t) => {
  const upstream = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({
      g: ['北京', '北京天气', '北京天气', null, '北京旅游', '北京大学', '北京地图', '北京时间', '北京站'].map(
        (q) => ({ q }),
      ),
    }),
  )
  const request = new Request(new URL('suggest', url), post({ q: '北京' }))
  const response = await worker.fetch(request, { SUGGEST_LIMIT: env.LIMIT })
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

test('omits web results without dropping cards that contain links', async (t) => {
  const entity = { type: 'entity', links: [{ label: '官网', url: 'https://example.org' }] }
  t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ ok: true, cards: [{ type: 'web' }, entity], notes: ['网页结果来自 Bing 网页搜索'] }),
  )
  const result = await worker.fetch(post({ q: 'test' }), env)
  assert.deepEqual(await result.json(), { ok: true, cards: [entity], notes: [] })
})
