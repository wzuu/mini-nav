import { skyIds, skies as weather } from './skies'
import { bindTabs, enhancePanel } from './widget-host'
import type { Decoration } from './layout-editor'
import { islands } from './islands'
import { download } from './storage'
const originals = islands.map((s) => s.name)
const fields = {
  pace: ['帧率', ['自动节能', '持续流畅', '极致节能']],
  clock: ['时钟位置', ['左上', '左下', '居中']],
  font: ['时钟字体', ['系统', '衬线', '等宽']],
  hours: ['时间格式', ['24 小时', '12 小时']],
  bar: ['控制栏', ['默认', '居中', '靠左']],
  always: ['搜索栏', ['按需展开', '常驻']],
  label: ['昵称字号', ['标准', '大', '小']],
  opacity: ['面板透明度', ['默认', '通透', '实色']],
  animate: ['环境动画', ['开启', '关闭']],
  orbit: ['缓慢环绕', ['关闭', '开启']],
  animals: ['动物与光点', ['标准', '关闭', '丰富']],
  audio: ['环境音', ['关闭', '海浪', '风声', '鸟鸣', '雨声', '风铃', '篝火', '钟声']],
  stats: ['显示 FPS', ['关闭', '开启']],
} as const
const skies = ['跟随全局', ...skyIds.map((id) => weather[id].label)]
const periods = ['跟随全局', '清晨', '白天', '黄昏', '月夜']
function defaults() {
  return {
    ...(Object.fromEntries(Object.keys(fields).map((k) => [k, 0])) as Record<keyof typeof fields, number>),
    sharedZoom: null as number | null,
    layouts: originals.map((name, i) => ({
      name,
      objects: [] as Decoration[],
      sky: i === 6 ? skyIds.indexOf('rain') + 1 : 0,
      period: i === 6 || i === 11 ? 4 : i === 10 ? 3 : 0,
      sea: '',
      yaw: 0,
      pitch: 0.595,
      zoom: 1,
      axis: 1,
      road: 0,
    })),
  }
}
type Studio = ReturnType<typeof defaults>
export const studioKey = 'islet.studio'
export function parseStudio(data: Studio) {
  const value = defaults()
  if (Array.isArray(data?.layouts) && data.layouts.length === 6)
    data = { ...data, layouts: [...data.layouts, ...value.layouts.slice(6)] }
  if (!data || !Array.isArray(data.layouts) || data.layouts.length !== islands.length)
    throw Error('主题格式无效')
  for (const k of Object.keys(fields) as (keyof typeof fields)[]) {
    if (!Number.isInteger(data[k]) || !fields[k][1][data[k]]) throw Error('设置无效')
    value[k] = data[k]
  }
  if (data.sharedZoom != null) {
    if (!Number.isFinite(data.sharedZoom) || data.sharedZoom < 0.82 || data.sharedZoom > 2.5)
      throw Error('缩放倍率无效')
    value.sharedZoom = data.sharedZoom
  }
  value.layouts = data.layouts.map(
    ({ objects = [], name, sky, period, sea, yaw, pitch, zoom, axis, road }) => {
      if (
        typeof name !== 'string' ||
        !name.trim() ||
        /[<>&]/.test(name) ||
        name.length > 12 ||
        typeof sea !== 'string' ||
        (sea && !/^#[a-f0-9]{6}$/i.test(sea)) ||
        !Number.isInteger(sky) ||
        !skies[sky] ||
        !Number.isInteger(period) ||
        !periods[period] ||
        ![yaw, pitch, zoom, axis, road].every(Number.isFinite) ||
        Math.abs(yaw) > 0.51 ||
        pitch < 0.46 ||
        pitch > 0.705 ||
        zoom < 0.82 ||
        zoom > 2.5 ||
        axis < 0.9 ||
        axis > 1.1 ||
        Math.abs(road) > 0.35
      )
        throw Error('布局无效')
      if (
        !Array.isArray(objects) ||
        objects.length > 40 ||
        !objects.every(
          (v) =>
            Array.isArray(v) &&
            v.length === 3 &&
            v.every(Number.isFinite) &&
            Math.hypot(v[0] / 8.52, v[1] / 5.85) <= 0.83 &&
            Number.isInteger(v[2]) &&
            v[2] >= 0 &&
            v[2] < 5,
        )
      )
        throw Error('摆件无效')
      return { objects, name, sky, period, sea, yaw, pitch, zoom, axis, road }
    },
  )
  return value
}
export const studio = defaults()
function load() {
  try {
    Object.assign(studio, parseStudio(JSON.parse(localStorage.getItem(studioKey) || 'null')))
  } catch {}
}
load()
function apply() {
  islands.forEach((s, i) => (s.name = studio.layouts[i].name))
  const root = document.documentElement
  for (const k of Object.keys(fields) as (keyof typeof fields)[]) root.dataset[k] = String(studio[k])
  document.querySelectorAll<HTMLElement>('[data-island]').forEach((b, i) => {
    b.childNodes[1].textContent = islands[i].name
  })
  window.dispatchEvent(new Event('studio'))
}
apply()
window.addEventListener('storage', (e) => {
  if (e.key === studioKey) {
    Object.assign(studio, defaults())
    load()
    apply()
    window.dispatchEvent(new Event('studio-sync'))
  }
})
export function resetStudio() {
  Object.assign(studio, defaults())
  apply()
  try {
    localStorage.setItem(studioKey, JSON.stringify(studio))
  } catch {}
}
export function saveStudio(status: HTMLElement) {
  try {
    parseStudio(studio)
    localStorage.setItem(studioKey, JSON.stringify(studio))
    status.textContent = '已自动保存'
  } catch {
    status.textContent = '保存失败'
  }
  apply()
}
function select(
  status: HTMLElement,
  grid: HTMLElement,
  label: string,
  items: readonly string[],
  n: number,
  set: (i: number) => void,
) {
  const l = document.createElement('label'),
    s = document.createElement('select')
  s.setAttribute('aria-label', label)
  l.textContent = label
  items.forEach((x) => s.add(new Option(x)))
  s.selectedIndex = n
  s.onchange = () => {
    set(s.selectedIndex)
    saveStudio(status)
  }
  l.append(s)
  grid.append(l)
}
export function performanceOptions(grid: HTMLElement, status: HTMLElement) {
  select(status, grid, fields.pace[0], fields.pace[1], studio.pace, (i) => (studio.pace = i))
}

export function studioPanel(
  form: HTMLElement,
  current: number,
  view: () => { yaw: number; pitch: number; zoom: number },
) {
  const host = form.querySelector<HTMLElement>('#studioOptions')!,
    status = form.querySelector<HTMLElement>('footer span')!
  const selected = host.querySelector('[role=tab][aria-selected=true]')?.id
  const sections = [
    ['布局', []],
    ['景色', []],
    ['时钟', ['clock', 'font', 'hours']],
    ['界面', ['bar', 'always', 'label', 'opacity']],
    ['动效', ['animate', 'orbit', 'animals', 'audio']],
    ['主题', []],
  ] as const
  host.innerHTML = `<div class="pref-tabs" role="tablist" aria-label="定制">
    ${sections.map(([name], i) => `<button type="button" role="tab" id="tab${i}" aria-controls="panel${i}">${name}</button>`).join('')}
  </div>`
  const panels = sections.map((_, i) => {
    const panel = document.createElement('div')
    panel.id = 'panel' + i
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', 'tab' + i)
    const grid = document.createElement('div')
    grid.className = 'pref-pair'
    panel.append(grid)
    host.append(panel)
    return { panel, grid }
  })
  bindTabs(host)
  host.querySelector<HTMLButtonElement>('#' + (selected || 'tab0'))!.click()
  const group = panels[0].grid
  const scenery = panels[1].grid
  const save = () => saveStudio(status)
  const a = studio.layouts[current]
  const name = document.createElement('input')
  name.value = a.name
  name.maxLength = 12
  name.setAttribute('aria-label', '小岛名称')
  name.onchange = () => {
    a.name = name.value.replace(/[<>&]/g, '').trim() || originals[current]
    name.value = a.name
    save()
  }
  const l = document.createElement('label')
  l.textContent = '当前小岛名称'
  l.append(name)
  l.className = 'pref-wide'
  group.append(l)
  const color = document.createElement('input')
  color.type = 'color'
  color.value = a.sea || '#80dfe4'
  color.oninput = () => {
    a.sea = color.value
    save()
  }
  const water = document.createElement('label')
  water.textContent = '海水颜色'
  water.append(color)
  water.className = 'pref-wide'
  scenery.append(water)
  select(status, scenery, '本岛天气', skies, a.sky, (i) => (a.sky = i))
  select(status, scenery, '锁定时段', periods, a.period, (i) => (a.period = i))
  for (const k of ['axis', 'road'] as const) {
    const input = document.createElement('input'),
      l = document.createElement('label')
    l.textContent = k === 'axis' ? '岛屿宽度' : '道路弯曲'
    input.type = 'range'
    input.min = k === 'axis' ? '.9' : '-.35'
    input.max = k === 'axis' ? '1.1' : '.35'
    input.step = '.01'
    input.value = String(a[k])
    input.onchange = () => {
      a[k] = +input.value
      save()
      status.textContent = '刷新后更新地形'
    }
    l.append(input)
    group.append(l)
  }
  sections.forEach(([, keys], index) => {
    for (const k of keys)
      select(status, panels[index].grid, fields[k][0], fields[k][1], studio[k], (i) => (studio[k] = i))
  })
  function actionRow(panel: HTMLElement, name: string) {
    const row = document.createElement('div')
    row.className = 'line'
    row.dataset.actions = name
    panel.append(row)
    return row
  }
  const layout = actionRow(panels[0].panel, 'layout')
  const theme = actionRow(panels[5].panel, 'theme')
  function button(actions: HTMLElement, title: string, fn: () => void) {
    const b = document.createElement('button')
    b.textContent = title
    b.type = 'button'
    b.onclick = fn
    actions.append(b)
  }
  button(layout, '保存当前视角', () => {
    const { yaw, pitch, zoom } = view()
    Object.assign(a, { yaw, pitch })
    if (studio.sharedZoom === null) a.zoom = zoom
    else studio.sharedZoom = zoom
    save()
    if (status.textContent !== '保存失败')
      status.textContent = studio.sharedZoom === null ? '已设为本岛默认视角' : '已保存本岛角度和各岛共用倍率'
  })
  button(layout, '重置本岛', () => {
    studio.layouts[current] = defaults().layouts[current]
    save()
    location.reload()
  })
  button(theme, '分享主题', () =>
    download({ format: 'islet-style-1', studio: { ...studio, audio: 0 } }, 'islet-style'),
  )
  button(theme, '导入主题', () => {
    const f = document.createElement('input')
    f.type = 'file'
    f.accept = '.json'
    f.onchange = async () => {
      try {
        const file = f.files![0]
        if (file.size > 65536) throw Error()
        const d = JSON.parse(await file.text())
        if (d.format !== 'islet-style-1') throw Error()
        const next = parseStudio(d.studio)
        next.audio = studio.audio
        if (confirm('应用全部小岛布局与界面主题并刷新？书签保持不变。')) {
          localStorage.setItem(studioKey, JSON.stringify(next))
          location.reload()
        }
      } catch {
        status.textContent = '无效主题'
      }
    }
    f.click()
  })
  button(theme, '阅读预设', () => {
    Object.assign(studio, { always: 1, bar: 1, font: 1, pace: 2, animals: 1, animate: 1, label: 1 })
    save()
    studioPanel(form, current, view)
  })
  button(theme, '景观预设', () => {
    Object.assign(studio, { always: 0, bar: 0, font: 0, pace: 0, animals: 2, animate: 0, orbit: 1 })
    save()
    studioPanel(form, current, view)
  })
  enhancePanel(form)
}
