import { cardSuggestions } from './zhiyi'
import { islands } from './islands'
import { jobs } from './jobs'
import { enabledIslands, mobileSearch } from './preferences'
import { type Entry, allPeople, entries, historyList } from './storage'
import { type Resident, normalize } from './bookmarks'
let transliterate: typeof import('pinyin-pro').pinyin | undefined
const cache = new Map<string, string>()
export function matches({ p, island }: Entry, q: string) {
  const name = [p.name, p.nickname, islands[island].name, jobs[p.role].name].join(' ').toLowerCase()
  if (!q || name.includes(q) || p.url.toLowerCase().includes(q)) return true
  if (!transliterate || !/[a-z]/i.test(q)) return false
  if (!cache.has(name)) {
    const parts = transliterate(name, { toneType: 'none', type: 'array' }).filter((s) => s.trim())
    cache.set(name, parts.join('') + ' ' + parts.map((s) => s[0]).join(''))
  }
  return cache.get(name)!.includes(q)
}
export async function dictionary(refresh: () => void) {
  if (transliterate) return
  try {
    transliterate = (await import('pinyin-pro')).pinyin
    refresh()
  } catch {}
}
export function searchBookmarks(open: (url: string) => void, locate: (id: number, p: Resident) => void) {
  const input = document.querySelector<HTMLInputElement>('#searchbar input')!
  const results = document.createElement('div')
  results.id = 'search-results'
  const content = document.createElement('div')
  content.className = 'search-content'
  const local = document.createElement('div')
  local.id = 'suggestions'
  const cards = document.createElement('section')
  cards.id = 'zhiyi'
  cards.setAttribute('aria-live', 'polite')
  content.append(local, cards)
  results.append(content)
  const updateCards = cardSuggestions(cards, open)
  input.after(results)
  input.setAttribute('aria-controls', results.id)
  let choices: Entry[] = [],
    index = -1
  function ranked() {
    const recent = historyList()
    const rank = (p: Resident) =>
      (p.favorite ? 100 : 0) + (recent.includes(p.url) ? recent.length - recent.indexOf(p.url) : 0)
    return entries(allPeople())
      .filter((x) => enabledIslands().includes(x.island))
      .sort((a, b) => rank(b.p) - rank(a.p))
  }
  function select(n: number) {
    index = n
    Array.from(local.children).forEach((el, i) => el.classList.toggle('chosen', i === n))
    local.children[n]?.scrollIntoView({ block: 'nearest' })
  }
  const localDisabled = () => mobileSearch.matches || local.classList.contains('suppressed')
  function suggestions() {
    index = -1
    content.scrollTop = 0
    local.replaceChildren()
    if (localDisabled()) {
      choices = []
      return
    }
    const q = input.value.trim().toLowerCase()
    choices = ranked()
      .filter((x) => matches(x, q))
      .slice(0, 6)
    function row(title: string, detail: string, run: () => void) {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = title
      const small = document.createElement('small')
      small.textContent = detail
      b.append(small)
      b.onclick = run
      local.append(b)
      return b
    }
    for (const { p, island } of choices) {
      const b = row(p.name, islands[island].name + ' · ' + new URL(p.url).hostname, () => open(p.url))
      const pin = document.createElement('span')
      pin.textContent = '定位'
      pin.onclick = (e) => {
        e.stopPropagation()
        locate(island, p)
      }
      b.append(pin)
    }
    if (q)
      row(normalize(q) ? '直接打开网址' : '搜索网络', input.value, () => {
        index = -1
        input.form!.requestSubmit()
      })
  }
  input.onfocus = () => {
    refresh()
    if (localDisabled()) return
    void dictionary(() => {
      if (index < 0 && document.activeElement === input) suggestions()
    })
  }
  let composing = false
  function refresh() {
    if (document.activeElement !== input) return
    suggestions()
    updateCards(composing || mobileSearch.matches ? '' : input.value.trim())
  }
  function preferencesChanged() {
    // A resize or another tab changing settings must never submit the current text.
    updateCards('')
    if (document.activeElement === input || mobileSearch.matches) suggestions()
  }
  mobileSearch.addEventListener('change', preferencesChanged)
  input.addEventListener('searchpreferences', preferencesChanged)
  input.oninput = refresh
  input.addEventListener('compositionstart', () => {
    composing = true
    updateCards('')
  })
  input.addEventListener('compositionend', () => {
    composing = false
    refresh()
  })
  input.form!.addEventListener('focusout', () => {
    queueMicrotask(() => {
      if (!input.form!.contains(document.activeElement)) updateCards('')
    })
  })
  input.form!.addEventListener('submit', () => updateCards(''))
  input.onkeydown = (e) => {
    if (e.isComposing || localDisabled()) return
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const n = local.childElementCount
      if (n)
        select(
          index < 0 ? (e.key === 'ArrowUp' ? n - 1 : 0) : (index + (e.key === 'ArrowUp' ? -1 : 1) + n) % n,
        )
    }
  }
  function submit() {
    if (localDisabled() || !choices[index]) return false
    open(choices[index].p.url)
    return true
  }
  return submit
}
