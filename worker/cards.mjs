const origin = 'https://wzuu.github.io'
// Reject oversized responses before parsing untrusted JSON.
async function readJSON(response, limit) {
  const stream = response.body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        limit -= chunk.byteLength
        if (limit < 0) throw new Error('Response too large')
        controller.enqueue(chunk)
      },
    }),
  )
  return new Response(stream).json()
}

async function suggest(q) {
  const url = new URL('https://www.baidu.com/sugrec')
  url.searchParams.set('prod', 'pc')
  url.searchParams.set('wd', q)
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(4000) })
  if (!response.ok) throw new Error('Suggestions unavailable')
  const data = await readJSON(response, 128 * 1024)
  const words = new Set()
  for (const item of data.g ?? []) {
    const word = typeof item?.q === 'string' ? item.q.trim() : ''
    if (word && word.length <= 160 && word !== q) words.add(word)
    if (words.size === 5) break
  }
  return [...words]
}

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
    if (url.pathname !== '/api/v1/suggest' || url.search)
      return new Response(null, { status: 404 })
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
    const fail = (status) => Response.json({ ok: false, error: '搜索建议暂不可用' }, { status, headers })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') return fail(405)
    if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return fail(415)
    const key = request.headers.get('CF-Connecting-IP') || 'unknown'
    if (!(await env.SUGGEST_LIMIT.limit({ key })).success) return fail(429)
    const q = await readQuery(request).catch(() => 400)
    if (typeof q !== 'string') return fail(q)
    try {
      return Response.json({ ok: true, words: await suggest(q) }, { headers })
    } catch {
      return fail(502)
    }
  },
}
