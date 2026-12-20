import { cardSuggestions, type AddResident } from './zhiyi'
import { islands } from './islands'
import { jobs } from './jobs'
import { mobileSearch, searchURL } from './preferences'
import { type Entry, stored } from './storage'
import { normalize } from './bookmarks'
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

const recentKey = 'islet.searchHistory'
function recentSearches(): string[] {
  const history = stored<unknown>(recentKey, [])
  return Array.isArray(history) ? history.filter((q) => typeof q === 'string' && q.trim()).slice(0, 5) : []
}

export function bindSearch(input: HTMLInputElement, open: (url: string) => void, add: AddResident) {
  const results = document.createElement('div')
  results.id = 'search-results'
  const words = document.createElement('div')
  words.id = 'suggestions'
  const cards = document.createElement('section')
  cards.id = 'zhiyi'
  cards.setAttribute('aria-label', '知意卡片结果')
  cards.setAttribute('aria-live', 'polite')
  results.append(words, cards)
  const updateCards = cardSuggestions(cards, open, add)
  input.after(results)
  input.setAttribute('aria-controls', results.id)
  const enabled = () => !mobileSearch.matches && !words.classList.contains('suppressed')
  let choices: string[] = []
  let index = -1
  let composing = false
  let timer = 0
  let request: AbortController | undefined

  function reset() {
    clearTimeout(timer)
    request?.abort()
    updateCards('')
    index = -1
    choices = []
    words.replaceChildren()
    results.scrollTop = 0
  }

  function run(q: string) {
    if (enabled()) {
      try {
        localStorage.setItem(recentKey, JSON.stringify([q, ...recentSearches()].slice(0, 5)))
      } catch {}
    }
    reset()
    open(searchURL(q))
  }

  function show(items: string[], label: string) {
    choices = items
    for (const value of items) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = value
      const source = document.createElement('small')
      source.textContent = label
      button.append(source)
      button.onclick = () => run(value)
      words.append(button)
    }
  }

  function refresh() {
    reset()
    if (composing || mobileSearch.matches || document.activeElement !== input) return
    const q = input.value.trim()
    if (!q) {
      if (enabled()) show(recentSearches(), '最近搜索')
      return
    }
    if (
      location.origin !== 'https://wzuu.github.io' ||
      q.length > 160 ||
      normalize(q) ||
      /^(?:[a-z]+:\/\/|www\.)|@/i.test(q)
    )
      return
    updateCards(q)
    if (!enabled()) return
    const controller = new AbortController()
    request = controller
    timer = window.setTimeout(async () => {
      const timeout = window.setTimeout(() => controller.abort(), 5000)
      try {
        const response = await fetch('https://cards.3kkk.cn/api/v1/suggest', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ q }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          signal: controller.signal,
        })
        if (!response.ok) return
        const data = await response.json()
        if (!controller.signal.aborted && enabled() && Array.isArray(data.words))
          show(data.words.filter((s: unknown) => typeof s === 'string' && s.trim()).slice(0, 5), '百度提示')
      } catch {
        // Suggestions are optional. Keep the selected engine available.
      } finally {
        clearTimeout(timeout)
      }
    }, 300)
  }

  mobileSearch.addEventListener('change', reset)
  input.addEventListener('searchpreferences', reset)
  input.onfocus = refresh
  input.oninput = refresh
  input.addEventListener('compositionstart', () => {
    composing = true
    reset()
  })
  input.addEventListener('compositionend', () => {
    composing = false
    refresh()
  })
  input.onkeydown = (e) => {
    if (e.isComposing || !choices.length || !enabled()) return
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const n = choices.length
    const step = e.key === 'ArrowUp' ? -1 : 1
    index = index < 0 ? (step < 0 ? n - 1 : 0) : (index + step + n) % n
    Array.from(words.children).forEach((el, i) => el.classList.toggle('chosen', i === index))
    words.children[index]?.scrollIntoView({ block: 'nearest' })
  }
  input.form!.onsubmit = (e) => {
    e.preventDefault()
    if (composing) return
    if (enabled() && choices[index]) return run(choices[index])
    const q = input.value.trim()
    if (!q) return input.focus()
    const url = normalize(q)
    if (!url) return run(q)
    reset()
    open(url)
  }
  return () => {
    composing = false
    reset()
  }
}
