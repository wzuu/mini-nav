const origin = 'https://wzuu.github.io'
const upstream = 'https://3kkk.cn/api/v1/cards'

async function readQuery(request) {
  const reader = request.body?.getReader()
  if (!reader) return 400
  const bytes = new Uint8Array(4096)
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (size + value.length > bytes.length) {
      await reader.cancel()
      return 413
    }
    bytes.set(value, size)
    size += value.length
  }
  const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size)))
  if (typeof data?.q !== 'string' || Object.keys(data).length !== 1) return 400
  const q = data.q.trim()
  return q && q.length <= 160 ? q : 400
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/v1/cards' || url.search) return new Response(null, { status: 404 })
    if (request.headers.get('Origin') !== origin) return new Response(null, { status: 403 })
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '600',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    }
    const fail = (status) => Response.json({ ok: false, error: '知意卡片暂不可用' }, { status, headers })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') return fail(405)
    if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return fail(415)
    if (!env.ZHIYI_KEY) return fail(503)
    const key = request.headers.get('CF-Connecting-IP') || 'unknown'
    if (!(await env.LIMIT.limit({ key })).success) return fail(429)
    const q = await readQuery(request).catch(() => 400)
    if (typeof q !== 'string') return fail(q)
    try {
      const response = await fetch(upstream, {
        method: 'POST',
        redirect: 'manual',
        headers: {
          Authorization: 'Bearer ' + env.ZHIYI_KEY,
          'X-Client-Domain': 'wzuu.github.io',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ q }),
        signal: AbortSignal.timeout(25000),
      })
      if (response.status === 429) return fail(429)
      if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json'))
        return fail(502)
      return new Response(response.body, { headers })
    } catch {
      return fail(502)
    }
  },
}
