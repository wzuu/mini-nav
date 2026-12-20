import { normalize } from './bookmarks'
import { Check, Plus, createElement } from 'lucide'

const endpoint = 'https://cards.3kkk.cn/api/v1/cards'
type Fields = Record<string, unknown>
type Open = (url: string) => void
const field = (x: unknown): Fields => (x && typeof x === 'object' ? (x as Fields) : {})
const list = (x: unknown): Fields[] => (Array.isArray(x) ? x.map(field) : [])
const text = (x: unknown) => (typeof x === 'string' || typeof x === 'number' ? String(x) : '')
const first = (...values: unknown[]) => values.map(text).find(Boolean) || ''

export type AddResident = (name: string, url: string) => boolean

function render(card: Fields, open: Open, q: string, add: AddResident) {
  const article = document.createElement('article')
  function line(tag: string, value: string) {
    if (!value) return
    const node = document.createElement(tag)
    node.textContent = value
    article.append(node)
  }
  const current = field(card.current)
  let title = first(card.title, card.name, card.question, card.fullName)
  let detail = first(
    card.text,
    card.summary,
    card.tagline,
    card.description,
    card.subtitle,
    card.address,
    card.artist,
  )
  switch (card.type) {
    case 'weather':
      title = first(field(card.location).name, title) + '天气'
      detail = [
        current.label,
        text(current.temp) && text(current.temp) + ' °C',
        text(current.humidity) && '湿度 ' + text(current.humidity) + '%',
      ]
        .map(text)
        .filter(Boolean)
        .join('  ')
      break
    case 'fx':
      title = [card.amount, field(card.from).code, '=', card.converted, field(card.to).code]
        .map(text)
        .join(' ')
      detail = text(card.rate) && '汇率 ' + text(card.rate)
      break
    case 'stock':
    case 'crypto':
      detail = [card.price, card.currency, card.status, card.updatedAt].map(text).filter(Boolean).join(' ')
      break
    case 'product':
      detail = [detail, text(field(card.price).text)].filter(Boolean).join('  ')
      break
    case 'tool':
      detail = '在知意中使用工具'
      break
  }
  if (!title && !detail && !list(card.items).length) return
  line('strong', title)
  line('p', detail)
  if (card.type === 'compare') {
    const table = document.createElement('table')
    function row(values: string[], tag: 'td' | 'th') {
      const tr = table.insertRow()
      for (const value of values) {
        const cell = document.createElement(tag)
        cell.textContent = value
        tr.append(cell)
      }
    }
    row(['规格', ...list(card.columns).map((c) => text(c.name))], 'th')
    for (const item of list(card.rows).slice(0, 5))
      if (Array.isArray(item.values)) row([text(item.label), ...item.values.map(text)], 'td')
    article.append(table)
    line('p', text(card.conclusion))
  }
  const specs = list(card.specs ?? card.facts).slice(0, 3)
  if (specs.length) line('p', specs.map((s) => text(s.label) + ' ' + text(s.value)).join(' / '))
  const links = document.createElement('footer')
  const seen = new Set<string>()
  function link(label: string, raw: unknown, name = label) {
    const url = text(raw)
    if (!label || !/^https?:\/\//i.test(url) || !normalize(url) || seen.has(url)) return
    seen.add(url)
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.onclick = () => open(url)
    const pair = document.createElement('span')
    pair.className = 'card-link'
    const save = document.createElement('button')
    save.type = 'button'
    save.className = 'add-resident'
    const state = (saved: boolean) => {
      const icon = createElement(saved ? Check : Plus)
      icon.setAttribute('width', '16')
      icon.setAttribute('height', '16')
      icon.setAttribute('aria-hidden', 'true')
      save.replaceChildren(icon)
      save.title = (saved ? '已在当前小岛' : '添加为村民') + ' · ' + name
      save.setAttribute('aria-label', save.title)
      save.disabled = saved
    }
    state(false)
    save.onclick = () => {
      if (add(name, url)) state(true)
    }
    pair.append(button, save)
    links.append(pair)
  }
  const primary = field(card.primary)
  link(first(primary.label, '打开网站'), primary.url ?? card.url, title || text(primary.label))
  if (card.type === 'tool') link('打开工具', 'https://3kkk.cn/?q=' + encodeURIComponent(q), title)
  for (const item of list(card.items).slice(0, 3))
    link(first(item.title, item.name), item.page ?? item.url ?? item.trackUrl)
  for (const item of list(card.citations ?? card.links).slice(0, 3))
    link(first(item.label, item.title), item.url)
  const source = field(card.source)
  if (source.name && !seen.has(text(source.url))) {
    const count = seen.size
    link('来源 ' + text(source.name), source.url, text(source.name))
    if (seen.size === count) line('aside', text(source.name))
  }
  article.append(links)
  line('aside', text(card.note))
  return article
}

export function cardSuggestions(panel: HTMLElement, open: Open, add: AddResident) {
  let timer = 0
  let controller: AbortController | undefined
  return (q: string) => {
    clearTimeout(timer)
    controller?.abort()
    panel.replaceChildren()
    if (panel.classList.contains('suppressed') || q.length < 2) return
    const request = new AbortController()
    controller = request
    timer = window.setTimeout(async () => {
      const timeout = window.setTimeout(() => {
        if (controller !== request) return
        request.abort()
        panel.textContent = '知意查询超时，仍可回车搜索'
      }, 28000)
      let failure = '无法连接知意卡片服务'
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ q }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          signal: request.signal,
        })
        if (request.signal.aborted) return
        if (!response.ok) {
          const message = response.status === 429 ? '知意查询过于频繁，请稍后重试' : '知意卡片服务异常'
          panel.textContent = message + '（' + response.status + '），仍可回车搜索'
          return
        }
        failure = '知意卡片数据异常'
        const data = await response.json()
        if (request.signal.aborted) return
        if (!data?.ok || !Array.isArray(data.cards)) throw new Error()
        const cards = list(data.cards)
          .filter((card) => card.type !== 'web')
          .slice(0, 6)
          .map((card) => render(card, open, q, add))
          .filter((el): el is HTMLElement => !!el)
        panel.replaceChildren()
        if (cards.length) panel.append(...cards)
      } catch {
        if (!request.signal.aborted) panel.textContent = failure + '，仍可回车搜索'
      } finally {
        clearTimeout(timeout)
      }
    }, 650)
  }
}
