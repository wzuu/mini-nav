import { islands } from './islands'

const engines = {
  百度: 'https://www.baidu.com/s?wd=',
  Google: 'https://www.google.com/search?q=',
  Bing: 'https://www.bing.com/search?q=',
  DuckDuckGo: 'https://duckduckgo.com/?q=',
  搜狗: 'https://www.sogou.com/web?query=',
  '360搜索': 'https://www.so.com/s?q=',
}
const items = [
  ['#clock time', '时间'],
  ['#date', '日期'],
  ['.choose', '天气与时段'],
  ['#sound', '音效按钮'],
  ['#hide', '隐藏界面按钮'],
  ['#labels', '头顶昵称'],
  ['#find', '搜索按钮'],
  ['#atlas', '切换小岛'],
  ['#manage', '管理村民'],
  ['#add', '新增村民'],
  ['#tip', '网站悬停提示'],
  ['#arrival', '抵达提示'],
  ['#nextBoat', '小船提示'],
] as const
const key = 'islet.preferences'
const defaultTitle = '微观导航主页'
type Engine = keyof typeof engines
const qualities = ['high', 'balanced', 'smooth'] as const
export type Quality = (typeof qualities)[number]
type Prefs = { quality: Quality; title: string; engine: Engine; newTab: boolean; hidden: string[]; enabled: number[] }
function defaults(): Prefs {
  return { quality: 'high', title: defaultTitle, engine: '百度', newTab: false, hidden: [], enabled: [0] }
}
function read() {
  const p = defaults()
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    if (Array.isArray(saved?.enabled))
      p.enabled = islands.map((_, i) => i).filter((i) => i === 0 || saved.enabled.includes(i))
    if (qualities.includes(saved?.quality)) p.quality = saved.quality
    if (typeof saved?.title === 'string' && saved.title !== '一平方公里的王国') p.title = saved.title
    if (saved && Object.hasOwn(engines, saved.engine)) p.engine = saved.engine
    p.newTab = saved?.newTab === true
    if (Array.isArray(saved?.hidden)) p.hidden = saved.hidden
    if (localStorage.getItem('islet.labels') === 'off') p.hidden.push('#labels')
  } catch {}
  return p
}
let prefs = read()
export const enabledIslands = () => prefs.enabled
export function adjacentIsland(id: number, direction: number) {
  const ids = prefs.enabled
  return ids[(ids.indexOf(id) + direction + ids.length) % ids.length]
}
export const useNewTab = () => prefs.newTab
export const searchURL = (s: string) => engines[prefs.engine] + encodeURIComponent(s)
export function preferences(
  dialog: (title: string, body: string) => void,
  message: (s: string) => void,
  refreshIslands: () => void,
  setQuality: (quality: Quality) => void,
) {
  const main = document.querySelector<HTMLElement>('#ui')!
  function apply() {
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
    document.querySelector('#island')!.setAttribute('aria-label', single
      ? '微缩海岛，拖动旋转，滚轮缩放，点击村民访问网站，按住村民拖动后松手甩出'
      : '微缩海岛，左右拖动或按小岛编号切岛，按住 Shift 拖动旋转，滚轮缩放，点击村民访问网站，按住村民拖动后松手甩出')
    const rest =
      (single || prefs.hidden.includes('#atlas')) && prefs.hidden.includes('#manage') && prefs.hidden.includes('#add')
    main.querySelector('#controls i')!.classList.toggle('suppressed', rest || prefs.hidden.includes('#find'))
    main.querySelector('#controls')!.classList.toggle('suppressed', rest && prefs.hidden.includes('#find'))
    main.querySelector<HTMLInputElement>('#searchbar input')!.placeholder = prefs.engine + '搜索或输入网址'
  }
  apply()
  window.addEventListener('storage', (e) => {
    if (e.key === key || e.key === 'islet.labels') {
      const previous = prefs.enabled
      prefs = read()
      apply()
      if (previous.join() !== prefs.enabled.join()) refreshIslands()
    }
  })
  function show() {
    dialog(
      '首页设置',
      `<form id="preferences">
   <div class="fields">
    <label>网站标题<input id="pageTitle" type="text" maxlength="64" placeholder="${defaultTitle}" autocomplete="off"></label>
    <div class="pref-pair">
    <label>链接打开方式<select id="target"><option value="same">当前标签页</option><option value="new">新标签页</option></select></label>
    <label>搜索引擎<select id="engine">${Object.keys(engines)
      .map((n) => '<option>' + n + '</option>')
      .join('')}</select></label>
    </div>
    <label>画质<select id="quality">
      <option value="high">高清 · 完整光影与抗锯齿</option>
      <option value="balanced">均衡 · 兼顾细节与帧率</option>
      <option value="smooth">流畅 · 优先提高帧率</option>
    </select></label>
    <fieldset><legend>我的小岛</legend>
     <div class="visibility">${islands.map(({ name }, i) => `<label class="switch">${i + 1} · ${name}<input type="checkbox" name="island" value="${i}" ${i === 0 ? 'disabled' : ''}></label>`).join('')}</div>
     <small>各岛独立管理村民。取消勾选会隐藏小岛并保留村民。</small>
    </fieldset>
    <fieldset><legend>页面显示</legend>
     <div class="visibility">${items.map(([id, text]) => `<label class="switch">${text}<input type="checkbox" value="${id}"></label>`).join('')}</div>
    </fieldset>
   </div>
   <div class="actions"><button id="resetPrefs" class="subtle" type="button">恢复默认设置</button><button type="submit" class="primary">保存设置</button></div>
  </form>`,
    )
    const form = document.querySelector<HTMLFormElement>('#preferences')!
    const title = form.querySelector<HTMLInputElement>('#pageTitle')!,
      target = form.querySelector<HTMLSelectElement>('#target')!,
      quality = form.querySelector<HTMLSelectElement>('#quality')!,
      engine = form.querySelector<HTMLSelectElement>('#engine')!
    const choices = Array.from(form.querySelectorAll<HTMLInputElement>('input[name=island]'))
    const checks = Array.from(form.querySelectorAll<HTMLInputElement>('input[type=checkbox]:not([name=island])'))
    function fill(p: Prefs) {
      quality.value = p.quality
      title.value = p.title
      target.value = p.newTab ? 'new' : 'same'
      engine.value = p.engine
      choices.forEach((c) => (c.checked = p.enabled.includes(Number(c.value))))
      checks.forEach((c) => (c.checked = !p.hidden.includes(c.value)))
    }
    fill(prefs)
    form.querySelector<HTMLButtonElement>('#resetPrefs')!.onclick = () => fill(defaults())
    form.onsubmit = (e) => {
      e.preventDefault()
      prefs = {
        quality: quality.value as Quality,
        title: title.value.trim() || defaultTitle,
        engine: engine.value as Engine,
        newTab: target.value === 'new',
        enabled: choices.filter((c) => c.checked).map((c) => Number(c.value)),
        hidden: checks.filter((c) => !c.checked).map((c) => c.value),
      }
      apply()
      document.querySelector<HTMLDialogElement>('#modal')!.close()
      refreshIslands()
      try {
        localStorage.setItem('islet.labels', main.dataset.labels!)
        localStorage.setItem(
          key,
          JSON.stringify({ ...prefs, hidden: prefs.hidden.filter((v) => v !== '#labels') }),
        )
        message('设置已保存')
      } catch {
        message('浏览器存储不可用，仅本页生效')
      }
    }
  }
  document.querySelector<HTMLButtonElement>('#settings')!.onclick = show
}
