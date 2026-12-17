import {
  createElement,
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  CloudLightning,
  CloudSnow,
  Sunrise,
  Sunset,
  Moon,
  ChevronDown,
  type IconNode,
} from 'lucide'
import type { Theme, Period } from './world/scene'
const weather: Record<Theme, [IconNode, string]> = {
  autumn: [Sun, '秋日暖阳'],
  cloud: [CloudSun, '多云'],
  mist: [CloudFog, '薄雾'],
  rain: [CloudRain, '细雨'],
  storm: [CloudLightning, '雷雨'],
  snow: [CloudSnow, '初雪'],
}
const periods: Record<Period, [IconNode, string]> = {
  dawn: [Sunrise, '清晨'],
  day: [Sun, '白天'],
  dusk: [Sunset, '黄昏'],
  night: [Moon, '月夜'],
}
type City = { name: string; latitude: number; longitude: number; admin1?: string; country?: string }
type State = {
  sky: Theme
  period: Period
  clock: boolean
  live: boolean
  city?: City
  updated: number
  observed?: Theme
}
function fromCode(code: number): Theme {
  if (code >= 95) return 'storm'
  if (code === 85 || code === 86 || (code >= 71 && code <= 77)) return 'snow'
  if (code >= 51) return 'rain'
  if (code >= 45) return 'mist'
  return code >= 2 ? 'cloud' : 'autumn'
}
function localPeriod(): Period {
  const h = new Date().getHours()
  return h < 5 || h >= 19 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : 'dusk'
}
function icon(node: IconNode) {
  const svg = createElement(node)
  svg.setAttribute('width', '18')
  svg.setAttribute('height', '18')
  return svg.outerHTML
}
export function setupClimate(
  theme: HTMLElement,
  list: HTMLElement,
  apply: (w: Theme, p: Period) => void,
  close: () => void,
) {
  const key = 'islet.climate'
  const state: State = { sky: 'autumn', period: 'day', clock: false, live: false, updated: 0 }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    if (saved && Object.hasOwn(weather, saved.sky) && Object.hasOwn(periods, saved.period))
      Object.assign(state, saved)
    else {
      const old = localStorage.getItem('islet.theme')
      if (old === 'dusk') state.period = 'dusk'
      if (old === 'snow') state.sky = 'snow'
    }
  } catch {}
  const buttons = (group: typeof weather | typeof periods) =>
    Object.entries(group)
      .map(
        ([k, [i, label]]) =>
          `<button data-mode="${k}"><span class="sky ${k}">${icon(i)}</span>${label}</button>`,
      )
      .join('')
  list.innerHTML = `
 <label class="switch">跟随本机时间<input type="checkbox" id="clockAuto"></label>
 <div class="modes periods">${buttons(periods)}</div>
 <label class="switch">跟随城市天气<input type="checkbox" id="liveWeather"></label>
 <div class="modes">${buttons(weather)}</div>
 <div id="cityBox">
 <form><input placeholder="输入城市名或拼音" aria-label="城市" required maxlength="60"><button>查找</button></form>
 <div id="results"></div>
 <small role="status"></small>
 <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">天气数据由 Open-Meteo 提供</a>
 </div>`
  const clock = list.querySelector<HTMLInputElement>('#clockAuto')!,
    live = list.querySelector<HTMLInputElement>('#liveWeather')!,
    cityBox = list.querySelector<HTMLElement>('#cityBox')!,
    form = list.querySelector('form')!,
    input = form.querySelector('input')!,
    results = list.querySelector<HTMLElement>('#results')!,
    status = list.querySelector('small')!
  let version = 0,
    searchId = 0,
    retry = 0,
    busy = false
  function draw(save = true) {
    const p = state.clock ? localPeriod() : state.period
    const sky = state.live && state.observed ? state.observed : state.sky
    const [i, text] = sky === 'autumn' && p !== 'day' ? periods[p] : weather[sky]
    theme.innerHTML = `<span class="sky ${sky === 'autumn' ? p : sky}">${icon(i)}</span><span>${text}</span>${icon(ChevronDown)}`
    theme.title = periods[p][1] + ' · ' + weather[sky][1]
    apply(sky, p)
    clock.checked = state.clock
    live.checked = state.live
    cityBox.hidden = !state.live
    list
      .querySelectorAll('button[data-mode]')
      .forEach((b) =>
        b.setAttribute('aria-pressed', String([p, sky].includes(b.getAttribute('data-mode') as Theme))),
      )
    if (save)
      try {
        localStorage.setItem(key, JSON.stringify(state))
      } catch {}
  }
  function stop() {
    version++
    searchId++
    busy = false
    retry = 0
    results.replaceChildren()
  }
  list.querySelectorAll<HTMLButtonElement>('button[data-mode]').forEach(
    (b) =>
      (b.onclick = () => {
        const k = b.dataset.mode!
        if (Object.hasOwn(periods, k)) {
          state.period = k as Period
          state.clock = false
        } else {
          state.sky = k as Theme
          state.live = false
          stop()
        }
        draw()
        close()
      }),
  )
  clock.onchange = () => {
    state.clock = clock.checked
    draw()
  }
  async function load(url: string) {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000), credentials: 'omit' })
    if (!response.ok) throw Error()
    return response.json()
  }
  async function refresh() {
    if (!state.live || busy) return
    const city = state.city
    if (!city) {
      status.textContent = '查找并选择城市后，每 30 分钟自动更新'
      return
    }
    const show = () =>
      (status.textContent =
        city.name +
        ' · ' +
        weather[state.observed!][1] +
        ' · ' +
        new Date(state.updated).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) +
        ' 更新')
    if (state.observed && Date.now() - state.updated < 1800000) {
      show()
      return
    }
    if (Date.now() < retry) return
    const current = ++version
    busy = true
    status.textContent = '正在更新 ' + city.name + '…'
    try {
      const data = await load(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=weather_code`,
      )
      if (version !== current) return
      const code = data.current?.weather_code
      if (!Number.isInteger(code)) throw Error()
      state.observed = fromCode(code)
      state.updated = Date.now()
      draw()
      show()
    } catch {
      if (current === version) {
        retry = Date.now() + 300000
        status.textContent = city.name + ' 更新失败，保留当前天气，5 分钟后重试'
      }
    } finally {
      if (current === version) busy = false
    }
  }
  live.onchange = () => {
    state.live = live.checked
    stop()
    draw()
    if (state.live) {
      refresh()
      if (!state.city) input.focus()
    }
  }
  form.onsubmit = async (e) => {
    e.preventDefault()
    const id = ++searchId
    results.textContent = '查找中…'
    try {
      const data = await load(
        'https://geocoding-api.open-meteo.com/v1/search?language=zh&count=5&name=' +
          encodeURIComponent(input.value.trim()),
      )
      if (id !== searchId) return
      results.textContent = data.results?.length ? '' : '未找到城市，请尝试拼音'
      for (const city of data.results || ([] as City[])) {
        const button = document.createElement('button')
        button.textContent = [city.name, city.admin1, city.country].filter(Boolean).join(' · ')
        button.onclick = () => {
          stop()
          state.city = { name: city.name, latitude: city.latitude, longitude: city.longitude }
          state.updated = 0
          state.observed = undefined
          input.value = ''
          draw()
          refresh()
        }
        results.append(button)
      }
    } catch {
      if (id === searchId) results.textContent = '查找失败，请检查网络后重试'
    }
  }
  window.addEventListener('storage', (e) => {
    if (e.key !== key || !e.newValue) return
    const incoming = JSON.parse(e.newValue)
    if (!Object.hasOwn(weather, incoming.sky) || !Object.hasOwn(periods, incoming.period)) return
    stop()
    Object.assign(state, { observed: undefined, city: undefined }, incoming)
    draw(false)
    refresh()
  })
  function tick() {
    if (!document.hidden) {
      draw(false)
      refresh()
    }
  }
  draw(false)
  refresh()
  setInterval(tick, 60000)
  document.addEventListener('visibilitychange', tick)
}
