import { skyIds } from './skies'
import { bindTabs, enhancePanel } from './widget-host'
import {
  saveStudio,
  studio,
  performanceOptions,
  studioPanel,
  studioKey,
  parseStudio,
  resetStudio,
} from './studio'
import { mergePeople, allPeople, download, writeAll } from './storage'
import { type Resident, peopleKey, readPeople, validPeople } from './bookmarks'
import { lastIsland, islands } from './islands'

const engines = {
  百度: 'https://www.baidu.com/s?wd=',
  Google: 'https://www.google.com/search?q=',
  Bing: 'https://www.bing.com/search?q=',
  DuckDuckGo: 'https://duckduckgo.com/?q=',
  搜狗: 'https://www.sogou.com/web?query=',
  '360搜索': 'https://www.so.com/s?q=',
}
export const mobileSearch = matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)')
const visibility = {
  general: [['#suggestions', '搜索建议']],
  display: [
    ['#clock time', '时间'],
    ['#date', '日期'],
    ['#labels', '头顶昵称'],
  ],
  buttons: [
    ['.choose', '天气与时段'],
    ['#sound', '音效按钮'],
    ['#find', '搜索按钮'],
    ['#photo', '摄影模式'],
    ['#atlas', '切换小岛'],
    ['#manage', '管理村民'],
    ['#add', '新增村民'],
  ],
  tips: [
    ['#tip', '网站悬停提示'],
    ['#arrival', '抵达提示'],
    ['#nextBoat', '小船提示'],
  ],
} as const
const items = Object.values(visibility).flat()
function switches(group: keyof typeof visibility) {
  const fps =
    group === 'buttons' ? '<label class="switch">显示 FPS<input type="checkbox" name="stats"></label>' : ''
  return `<div class="visibility">${visibility[group].map(([id, text]) => `<label class="switch">${text}<input type="checkbox" value="${id}"></label>`).join('')}${fps}</div>`
}
const key = 'islet.preferences'
const defaultTitle = '微观导航主页'
type Engine = keyof typeof engines
const qualities = ['fine', 'high', 'balanced', 'smooth'] as const
export type Quality = (typeof qualities)[number]
type UIStyle = 'classic' | 'liquid'
type LabelStyle = 'auto' | 'game'
type Prefs = {
  labelStyle: LabelStyle
  uiStyle: UIStyle
  quality: Quality
  title: string
  engine: Engine
  newTab: boolean
  hidden: string[]
  enabled: number[]
}
function defaults(): Prefs {
  return {
    labelStyle: 'auto',
    uiStyle: 'classic',
    quality: 'high',
    title: defaultTitle,
    engine: '百度',
    newTab: true,
    hidden: ['#suggestions'],
    enabled: [0],
  }
}
function currentControls(hidden: unknown[]) {
  return hidden.filter((id) => id !== '#hide' && id !== '#zhiyi')
}
function read() {
  const p = defaults()
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    if (Array.isArray(saved?.enabled))
      p.enabled = islands.map((_, i) => i).filter((i) => i === 0 || saved.enabled.includes(i))
    if (saved?.labelStyle === 'game') p.labelStyle = 'game'
    if (saved?.uiStyle === 'liquid') p.uiStyle = 'liquid'
    if (qualities.includes(saved?.quality)) p.quality = saved.quality
    if (typeof saved?.title === 'string' && saved.title !== '一平方公里的王国') p.title = saved.title
    if (saved && Object.hasOwn(engines, saved.engine)) p.engine = saved.engine
    if (typeof saved?.newTab === 'boolean') p.newTab = saved.newTab
    if (Array.isArray(saved?.hidden)) {
      saved.hidden = currentControls(saved.hidden)
      p.hidden =
        saved.searchDefaultsVersion === 2 ? saved.hidden : [...new Set([...saved.hidden, ...p.hidden])]
    }
    if (localStorage.getItem('islet.labels') === 'off') p.hidden.push('#labels')
  } catch {}
  return p
}
let prefs = read()
export function setLabels(on: boolean) {
  prefs.hidden = prefs.hidden.filter((v) => v !== '#labels')
  if (!on) prefs.hidden.push('#labels')
  document.querySelector<HTMLElement>('#ui')!.dataset.labels = on ? 'on' : 'off'
  try {
    localStorage.setItem('islet.labels', on ? 'on' : 'off')
  } catch {}
}
export const currentQuality = () => prefs.quality
export const enabledIslands = () => prefs.enabled
export function adjacentIsland(id: number, direction: number) {
  const ids = prefs.enabled
  return ids[(ids.indexOf(id) + direction + ids.length) % ids.length]
}
export const useNewTab = () => prefs.newTab
export const searchURL = (s: string) => engines[prefs.engine] + encodeURIComponent(s)
export function preferences(
  dialog: (title: string, body: string) => void,
  current: () => number,
  view: () => { yaw: number; pitch: number; zoom: number },
  refreshIslands: () => void,
  setQuality: (quality: Quality) => void,
) {
  const main = document.querySelector<HTMLElement>('#ui')!
  function updateSearchSettings() {
    const hint = document.querySelector('#preferences #suggestionHint')
    if (!hint) return
    hint.textContent = mobileSearch.matches
      ? '手机端已禁用搜索建议。开关显示桌面端设置。'
      : '搜索建议在本机保留最近 5 次搜索。网页版输入时，开启搜索建议会向百度请求提示。回车使用所选引擎。'
    for (const [id] of visibility.general) {
      const control = document.querySelector<HTMLInputElement>(`#preferences input[value="${id}"]`)!
      control.disabled = mobileSearch.matches
    }
  }
  mobileSearch.addEventListener('change', updateSearchSettings)
  function apply() {
    main.dataset.labelStyle = prefs.labelStyle
    if (document.documentElement.dataset.uiStyle !== prefs.uiStyle)
      document.documentElement.dataset.uiStyle = prefs.uiStyle
    setQuality(prefs.quality)
    document.title = prefs.title
    for (const [selector] of items) {
      if (selector === '#labels') {
        main.dataset.labels = prefs.hidden.includes(selector) ? 'off' : 'on'
        continue
      }
      main.querySelector(selector)!.classList.toggle('suppressed', prefs.hidden.includes(selector))
    }
    const single = prefs.enabled.length === 1
    main.querySelector<HTMLElement>('#atlas')!.hidden = single
    document
      .querySelector('#island')!
      .setAttribute(
        'aria-label',
        single
          ? '微缩海岛，拖动旋转，滚轮缩放，点击村民访问网站，按住村民拖动后松手甩出'
          : '微缩海岛，左右拖动或按小岛编号切岛，按住 Shift 拖动旋转，滚轮缩放，点击村民访问网站，按住村民拖动后松手甩出',
      )
    const rest =
      prefs.hidden.includes('#photo') &&
      (single || prefs.hidden.includes('#atlas')) &&
      prefs.hidden.includes('#manage') &&
      prefs.hidden.includes('#add')
    main.querySelector('#controls i')!.classList.toggle('suppressed', rest || prefs.hidden.includes('#find'))
    main.querySelector('#controls')!.classList.toggle('suppressed', rest && prefs.hidden.includes('#find'))
    main.querySelector<HTMLInputElement>('#searchbar input')!.placeholder = prefs.engine + '搜索或输入网址'
  }
  apply()
  window.addEventListener('storage', (e) => {
    if (e.key === key || e.key === 'islet.labels') {
      const previous = prefs
      prefs = read()
      apply()
      if (
        previous.engine !== prefs.engine ||
        visibility.general.some(([id]) => previous.hidden.includes(id) !== prefs.hidden.includes(id))
      )
        main.querySelector('#searchbar input')!.dispatchEvent(new Event('searchpreferences'))
      refreshPreferences()
      if (previous.enabled.join() !== prefs.enabled.join()) refreshIslands()
    }
  })
  window.addEventListener('studio-sync', () => {
    const form = document.querySelector<HTMLElement>('#modal[open] #studio')
    if (form) studioPanel(form, current(), view)
    refreshPreferences()
  })
  function refreshPreferences() {
    const tab = document.querySelector('#modal[open] #preferences [role=tab][aria-selected=true]')
    if (tab) {
      show()
      document.getElementById(tab.id)?.click()
    }
  }
  document.querySelector<HTMLButtonElement>('#customize')!.onclick = () => {
    dialog(
      '定制',
      '<section id="studio"><div id="studioOptions"></div><footer><span role="status"></span></footer></section>',
    )
    studioPanel(document.querySelector<HTMLElement>('#studio')!, current(), view)
  }
  function show() {
    dialog(
      '首页设置',
      `<form id="preferences">
   <div class="pref-tabs" role="tablist" aria-label="首页设置">
    ${['常规', '小岛', '显示', '按钮', '提示', '性能', '数据'].map((name, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="panel${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${name}</button>`).join('')}
   </div>
   <div class="fields" role="tabpanel" id="panel0" aria-labelledby="tab0">
    <label>网站标题<input id="pageTitle" type="text" maxlength="64" placeholder="${defaultTitle}" autocomplete="off"></label>
    <div class="pref-pair">
    <label>链接打开方式<span class="select-shell"><select id="target"><option value="same">当前标签页</option><option value="new">新标签页</option></select></span></label>
    <label>搜索引擎<span class="select-shell"><select id="engine">${Object.keys(engines)
      .map((n) => '<option>' + n + '</option>')
      .join('')}</select></span></label>
    </div>
    ${switches('general')}
    <small id="suggestionHint"></small>
   </div>
   <div class="fields" role="tabpanel" id="panel1" aria-labelledby="tab1" hidden>
    <fieldset><legend>我的小岛</legend>
     <div class="visibility">${islands.map(({ name }, i) => `<label class="switch">${i + 1} · ${name}<input type="checkbox" name="island" value="${i}" ${i === 0 ? 'disabled' : ''}></label>`).join('')}</div>
     <small>各岛独立管理村民。取消勾选会隐藏小岛并保留村民。</small>
    </fieldset>
    <fieldset><legend>视角</legend>
     <div class="visibility"><label class="switch">同步各岛缩放<input type="checkbox" name="syncZoom"></label></div>
     <small>切岛保留当前倍率。保存当前视角可更新共用倍率，旋转和俯仰仍按岛保存。</small>
    </fieldset>
   </div>
   <div class="fields" role="tabpanel" id="panel2" aria-labelledby="tab2" hidden>
    <fieldset><legend>界面风格</legend>
      <div class="style-picker">
        <label><input type="radio" name="uiStyle" value="classic"><span>经典风格</span></label>
        <label><input type="radio" name="uiStyle" value="liquid"><span>液态玻璃</span></label>
      </div>
    </fieldset>
    <fieldset><legend>头顶昵称风格</legend>
      <div class="style-picker">
        <label><input type="radio" name="labelStyle" value="auto"><span>跟随界面</span></label>
        <label><input type="radio" name="labelStyle" value="game"><span>游戏风格</span></label>
      </div>
    </fieldset>
    <fieldset><legend>页面显示</legend>
     ${switches('display')}
    </fieldset>
   </div>
   <div class="fields" role="tabpanel" id="panel3" aria-labelledby="tab3" hidden>
    <fieldset><legend>首页按钮</legend>${switches('buttons')}</fieldset>
   </div>
   <div class="fields" role="tabpanel" id="panel4" aria-labelledby="tab4" hidden>
    <fieldset><legend>场景提示</legend>${switches('tips')}</fieldset>
   </div>
   <div class="fields" role="tabpanel" id="panel5" aria-labelledby="tab5" hidden>
    <label>画质<span class="select-shell"><select id="quality">
      <option value="fine">精致 · 更细腻的模型与光影</option>
      <option value="high">高清 · 完整光影与抗锯齿</option>
      <option value="balanced">均衡 · 兼顾细节与帧率</option>
      <option value="smooth">流畅 · 优先提高帧率</option>
    </select></span></label>
    <div class="select-shell" id="performanceOptions"></div>
   </div>
   <div class="backup" role="tabpanel" id="panel6" aria-labelledby="tab6" hidden>
    <p>备份首页设置、天气和所有小岛的村民与网址。覆盖前自动下载旧备份。合并仅添加不重复的网址。<label class="switch">仅合并书签<input id="merge" type="checkbox" name="merge"></label></p>
    <div class="actions"><button type="button" class="secondary" id="backup">导出 JSON</button><button type="button" class="primary" id="upload">导入 JSON</button></div>
    <input hidden type="file" accept=".json,application/json" id="file">
   </div>
   <footer><span role="status"></span><button id="resetPrefs" type="button">恢复默认设置</button></footer>
  </form>`,
    )
    const form = document.querySelector<HTMLFormElement>('#preferences')!
    const title = form.querySelector<HTMLInputElement>('#pageTitle')!,
      target = form.querySelector<HTMLSelectElement>('#target')!,
      quality = form.querySelector<HTMLSelectElement>('#quality')!,
      engine = form.querySelector<HTMLSelectElement>('#engine')!
    const stats = form.querySelector<HTMLInputElement>('input[name=stats]')!
    const syncZoom = form.querySelector<HTMLInputElement>('input[name=syncZoom]')!
    const styles = form.querySelectorAll<HTMLInputElement>('input[name=uiStyle]')
    const choices = Array.from(form.querySelectorAll<HTMLInputElement>('input[name=island]'))
    const checks = Array.from(form.querySelectorAll<HTMLInputElement>('input[type=checkbox]:not([name])'))
    function fill(p: Prefs) {
      form.querySelector<HTMLInputElement>(`input[name=labelStyle][value=${p.labelStyle}]`)!.checked = true
      styles.forEach((radio) => (radio.checked = radio.value === p.uiStyle))
      stats.checked = Boolean(studio.stats)
      syncZoom.checked = studio.sharedZoom !== null
      quality.value = p.quality
      title.value = p.title
      target.value = p.newTab ? 'new' : 'same'
      engine.value = p.engine
      choices.forEach((c) => (c.checked = p.enabled.includes(Number(c.value))))
      checks.forEach((c) => (c.checked = !p.hidden.includes(c.value)))
    }
    fill(prefs)
    updateSearchSettings()
    const status = form.querySelector<HTMLElement>('[role=status]')!
    performanceOptions(form.querySelector<HTMLElement>('#performanceOptions')!, status)
    bindTabs(form)
    form.onsubmit = (e) => e.preventDefault()
    form.querySelector<HTMLButtonElement>('#resetPrefs')!.onclick = () => {
      if (!confirm('恢复默认首页设置？各岛村民将保留。')) return
      resetStudio()
      choices.forEach((c, i) => (c.previousSibling!.textContent = i + 1 + ' · ' + islands[i].name))
      fill(defaults())
      form
        .querySelectorAll<HTMLSelectElement>('#performanceOptions select')
        .forEach((s) => (s.selectedIndex = 0))
      save()
    }
    title.oninput = save
    form.onchange = (e) => {
      if (e.target === stats) {
        studio.stats = Number(stats.checked)
        saveStudio(status)
        return
      }
      if (e.target === syncZoom) {
        studio.sharedZoom = syncZoom.checked ? view().zoom : null
        saveStudio(status)
        return
      }
      if ((e.target as Element).closest('.backup, #performanceOptions')) return
      if (
        e.target instanceof HTMLSelectElement ||
        (e.target instanceof HTMLInputElement && ['radio', 'checkbox'].includes(e.target.type))
      )
        save()
    }
    bindBackup(form, status)
    enhancePanel(form)
    function save() {
      const previous = prefs.enabled
      const oldStyle = prefs.uiStyle
      prefs = {
        labelStyle: form.querySelector<HTMLInputElement>('input[name=labelStyle]:checked')!
          .value as LabelStyle,
        uiStyle: form.querySelector<HTMLInputElement>('input[name=uiStyle]:checked')!.value as UIStyle,
        quality: quality.value as Quality,
        title: title.value.trim() || defaultTitle,
        engine: engine.value as Engine,
        newTab: target.value === 'new',
        enabled: choices.filter((c) => c.checked).map((c) => Number(c.value)),
        hidden: checks.filter((c) => !c.checked).map((c) => c.value),
      }
      apply()
      if (oldStyle !== prefs.uiStyle) enhancePanel(form)
      if (previous.join() !== prefs.enabled.join()) refreshIslands()
      try {
        localStorage.setItem('islet.labels', main.dataset.labels!)
        localStorage.setItem(
          key,
          JSON.stringify({
            ...prefs,
            searchDefaultsVersion: 2,
            hidden: prefs.hidden.filter((v) => v !== '#labels'),
          }),
        )
        status.textContent = '已自动保存'
      } catch {
        status.textContent = '保存失败，仅本页生效'
      }
    }
  }
  document.querySelector<HTMLButtonElement>('#settings')!.onclick = show
}

function bindBackup(form: HTMLFormElement, status: HTMLElement) {
  const file = form.querySelector<HTMLInputElement>('#file')!
  form.querySelector<HTMLButtonElement>('#upload')!.onclick = () => file.click()
  form.querySelector<HTMLButtonElement>('#backup')!.onclick = () => {
    try {
      const data = backup()
      download(data, 'islet-' + new Date().toISOString().slice(0, 10))
      status.textContent = '已生成备份'
    } catch {
      status.textContent = '导出失败，请检查浏览器存储'
    }
  }
  function backup() {
    return {
      format: 'islet-v1',
      studio,
      prefs: { ...prefs, searchDefaultsVersion: 2 },
      island: lastIsland(prefs.enabled),
      people: islands.map((_, i) => readPeople(i)),
      climate: JSON.parse(localStorage.getItem('islet.climate') || 'null'),
    }
  }
  file.onchange = async () => {
    const selected = file.files?.[0]
    file.value = ''
    if (!selected) return
    try {
      if (selected.size > 8 * 1024 * 1024) {
        status.textContent = '文件超过 8 MB'
        return
      }
      const {
        format,
        prefs: p,
        people,
        island,
        studio: custom,
        climate: c,
      } = JSON.parse(await selected.text())
      if (p.engine === '知意') p.engine = defaults().engine
      if (Array.isArray(p.hidden)) p.hidden = currentControls(p.hidden)
      const layout = custom ? parseStudio(custom) : null
      const skies: readonly string[] = skyIds
      if (
        format !== 'islet-v1' ||
        !qualities.includes(p.quality) ||
        (p.labelStyle !== undefined && !['auto', 'game'].includes(p.labelStyle)) ||
        (p.uiStyle !== undefined && !['classic', 'liquid'].includes(p.uiStyle)) ||
        p.title.length > 64 ||
        typeof p.title !== 'string' ||
        typeof p.engine !== 'string' ||
        !Object.hasOwn(engines, p.engine) ||
        typeof p.newTab !== 'boolean' ||
        !Array.isArray(p.hidden) ||
        !p.hidden.every((v: unknown) => items.some(([id]) => id === v)) ||
        !Array.isArray(p.enabled) ||
        !p.enabled.includes(0) ||
        !p.enabled.includes(island) ||
        !p.enabled.every(
          (v: number, i: number) =>
            Number.isInteger(v) && v >= 0 && v < islands.length && (!i || v > p.enabled[i - 1]),
        ) ||
        !Array.isArray(people) ||
        ![6, islands.length].includes(people.length) ||
        !people.every(validPeople) ||
        people.some((ps: Resident[]) => ps.length > 100) ||
        (c !== null &&
          (Object.hasOwn(c, '__proto__') ||
            !skies.includes(c.sky) ||
            !['dawn', 'day', 'dusk', 'night'].includes(c.period) ||
            typeof c.clock !== 'boolean' ||
            typeof c.live !== 'boolean' ||
            !Number.isFinite(c.updated) ||
            (c.observed !== undefined && !skies.includes(c.observed)) ||
            (c.city !== undefined &&
              (typeof c.city.name !== 'string' ||
                !Number.isFinite(c.city.latitude) ||
                !Number.isFinite(c.city.longitude)))))
      )
        throw new Error()
      if (!form.isConnected || !form.closest('dialog[open]')) return
      const merge = form.querySelector<HTMLInputElement>('#merge')!.checked
      const data = allPeople(),
        skipped = merge ? mergePeople(data, people) : 0
      if (merge && !data.every(validPeople)) {
        status.textContent = '合并后单岛超过 100 人'
        return
      }
      if (
        !confirm(
          '备份包含 ' +
            people.flat().length +
            ' 位村民，' +
            p.enabled.length +
            ' 座启用小岛。' +
            (merge ? '跳过 ' + skipped + ' 个重复网址，确认合并？' : '确认覆盖当前设置、天气和所有小岛？'),
        )
      )
        return
      download(backup(), 'islet-before-import-' + Date.now())
      if (merge) {
        try {
          writeAll(new Map(data.map((ps, i) => [peopleKey(i), JSON.stringify(ps)])))
        } catch {
          status.textContent = '合并失败，请检查存储空间'
          return
        }
        location.reload()
        return
      }
      const changes = new Map<string, string | null>([
        [key, JSON.stringify({ ...p, hidden: p.hidden.filter((v: string) => v !== '#labels') })],
        ['islet.labels', p.hidden.includes('#labels') ? 'off' : 'on'],
        ['islet.island', String(island)],
        ['islet.climate', c && JSON.stringify(c)],
        ['islet.theme', null],
      ])
      if (layout) changes.set(studioKey, JSON.stringify(layout))
      people.forEach((list: Resident[], i: number) => changes.set(peopleKey(i), JSON.stringify(list)))
      try {
        writeAll(changes)
      } catch {
        status.textContent = '导入失败，请检查存储空间'
        return
      }
      location.reload()
    } catch {
      status.textContent = '文件无效，请选择首页备份'
    }
  }
}
