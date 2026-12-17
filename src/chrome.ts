import { islands } from './islands'
import { adjacentIsland, enabledIslands, preferences, searchURL, type Quality } from './preferences'
import {
  createElement,
  Settings,
  Map as MapIcon,
  Wheat,
  Flower2,
  TreePalm,
  MountainSnow,
  Landmark,
  Telescope,
  Ship,
  VolumeX,
  Volume2,
  EyeOff,
  Search,
  UsersRound,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
  Trash2,
  Shuffle,
  Pencil,
  RotateCcw,
  UserRoundPlus,
  ChevronLeft,
  Globe2,
  type IconNode,
} from 'lucide'
import { islandRoles, jobs } from './jobs'
import { areas, palette, normalize, type Resident, type Area } from './bookmarks'
import { createPortrait } from './portrait'
import type { Theme, Period } from './world/scene'
import { setupClimate } from './climate'
import {
  siBaidu,
  siGithub,
  siGoogle,
  siBilibili,
  siXiaohongshu,
  siDouban,
  siGmail,
  siWikipedia,
  siZhihu,
  siYoutube,
  type SimpleIcon,
} from 'simple-icons'

export const el = <E extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<E>(selector)!
function svg(icon: IconNode, size = 20) {
  const node = createElement(icon)
  node.setAttribute('width', String(size))
  node.setAttribute('height', String(size))
  node.setAttribute('stroke-width', '1.9')
  node.setAttribute('aria-hidden', 'true')
  return node.outerHTML
}
function button(id: string, label: string, icon: IconNode, size = 20) {
  return `<button id="${id}" type="button" class="icon" aria-label="${label}" data-hint="${label}">${svg(icon, size)}</button>`
}
const logos: Record<string, SimpleIcon> = {
  'baidu.com': siBaidu,
  'github.com': siGithub,
  'google.com': siGoogle,
  'bilibili.com': siBilibili,
  'zhihu.com': siZhihu,
  'xiaohongshu.com': siXiaohongshu,
  'douban.com': siDouban,
  'youtube.com': siYoutube,
  'zh.wikipedia.org': siWikipedia,
  'mail.google.com': siGmail,
}
function website(p: Resident) {
  const box = document.createElement('span')
  box.className = 'website'
  const host = new URL(p.url).hostname.replace(/^www\./, '')
  const badge = document.createElement('strong')
  badge.setAttribute('aria-hidden', 'true')
  const logo = Object.hasOwn(logos, host) ? logos[host] : null
  badge.style.background = logo ? '#' + logo.hex : '#3a929f'
  if (logo) {
    badge.innerHTML = `<svg viewBox="0 0 24 24" width="17" height="17" fill="white"><path d="${logo.path}"/></svg>`
  } else badge.textContent = Array.from(p.name)[0]?.toUpperCase() ?? '↗'
  const name = document.createElement('span')
  name.textContent = p.name
  box.append(badge, name)
  return box
}

export function createUI(options: {
  current: () => number
  travel: (n: number) => void
  data: () => Resident[]
  change: (data: Resident[], added?: string) => void
  quality: (quality: Quality) => void
  season: (theme: Theme, period: Period) => void
  tone: (frequency?: number) => void
  mute: (enabled: boolean) => void
  resetView: () => void
  quiet: (hidden: boolean) => void
  open: (url: string) => void
  unhover: () => void
}) {
  const areasHere = () => {
    const [field, mill, bakery] = islands[options.current()].areas
    return { ...areas, field, mill, bakery }
  }
  const symbols = [Wheat, Flower2, TreePalm, MountainSnow, Landmark, Telescope]
  const main = el('#ui')
  main.innerHTML = `
    <div id="labels"></div><div id="clock"><time></time><span id="date"></span></div>
    <div class="top">
      <div class="choose">
        <button id="theme" class="glass" aria-expanded="false" aria-label="天气与时段" aria-controls="seasons"></button>
        <div id="seasons" class="glass panel" hidden>
        </div>
      </div>
      ${button('sound', '开启音效', VolumeX)}
      ${button('hide', '隐藏界面 · H', EyeOff)}
    </div>
    <nav id="controls" aria-label="岛屿导航" class="glass">
      <button id="find" aria-label="搜索" data-hint="搜索或输入网址">${svg(Search, 21)} <span>搜索</span> <kbd>/</kbd></button>
      <i></i>
      ${button('atlas', '切换小岛', MapIcon, 21)}
      <div id="routes" class="glass panel" hidden>
      <strong>选择小岛</strong>
      <div>${islands.map(({ name, color, tint }, i) => `<button data-island="${i}" style="--ink:${color};--paper:${tint}"><span>${svg(symbols[i], 20)}</span>${name}<small>${i + 1}</small></button>`).join('')}</div>
      <p>左右拖动切岛 · 点击小船前往下一岛</p>
      </div>
      ${button('manage', '管理村民', UsersRound, 22)}
      ${button('add', '新增村民', Plus, 24)}
    </nav>
    ${button('settings', '首页设置', Settings, 21)}
    <form id="searchbar" hidden class="glass panel" role="search">
      ${svg(Search, 22)}<input name="query" aria-label="搜索或输入网址" placeholder="搜索或输入网址" type="text" autocomplete="off" spellcheck="false">
      <button type="submit" class="icon" aria-label="前往">${svg(ArrowRight)}</button>
    </form>
    <div id="arrival" hidden class="glass"></div>
    <div id="nextBoat" hidden class="glass">${svg(Ship, 16)}<span></span></div>
    <aside id="tip" class="glass" hidden></aside>
    <div id="note" role="status" hidden></div>
    <dialog aria-labelledby="modal-heading" class="glass" id="modal"></dialog>
  `
  try {
    main.dataset.labels = localStorage.getItem('islet.labels') || 'on'
  } catch {}
  const controls = el('#controls'),
    list = el('#seasons'),
    theme = el('#theme')
  const search = el<HTMLFormElement>('#searchbar'),
    query = el<HTMLInputElement>('#searchbar input')
  const modal = el<HTMLDialogElement>('#modal'),
    tip = el('#tip'),
    sound = el('#sound')
  const preview = createPortrait()
  let sounds = false,
    timeout = 0
  let quiet = false
  const now = () => {
    const d = new Date()
    el('time').textContent = [d.getHours(), d.getMinutes()].map((n) => String(n).padStart(2, '0')).join(':')
    el('#date').textContent = `${d.getMonth() + 1}月${d.getDate()}日  ·  星期${'日一二三四五六'[d.getDay()]}`
  }
  now()
  setInterval(now, 4000)
  function message(text: string) {
    const note = el('#note')
    note.textContent = text
    note.hidden = false
    clearTimeout(timeout)
    timeout = window.setTimeout(() => (note.hidden = true), 2250)
  }
  function showTip(p?: Resident) {
    tip.hidden = !p || quiet || modal.open
    if (!p || tip.hidden) return
    tip.replaceChildren(website(p))
    tip.insertAdjacentHTML('beforeend', svg(ArrowUpRight, 16))
  }
  function placeTip(x: number, y: number) {
    const half = tip.offsetWidth / 2 + 8
    tip.style.left = Math.max(half, Math.min(innerWidth - half, x)) + 'px'
    tip.style.top = Math.max(58, y) + 'px'
  }
  function hideSearch() {
    if (search.hidden) return
    query.blur()
    search.hidden = true
    controls.hidden = false
    query.value = ''
  }
  const atlas = el('#atlas'),
    routes = el('#routes')
  let timer = 0
  function mark(arrived = false) {
    const i = options.current()
    atlas.dataset.number = String(i + 1)
    atlas.setAttribute('aria-label', '切换小岛，当前' + islands[i].name)
    el('#nextBoat span').textContent = '前往' + islands[adjacentIsland(i, 1)].name
    routes.querySelectorAll('button').forEach((b, j) => {
      b.hidden = !enabledIslands().includes(j)
      b.setAttribute('aria-pressed', String(i === j))
    })
    if (arrived && !quiet) {
      const tag = el('#arrival')
      tag.innerHTML = svg(symbols[i], 18) + ' ' + (i + 1) + ' · ' + islands[i].name
      tag.hidden = false
      clearTimeout(timer)
      timer = window.setTimeout(() => (tag.hidden = true), 1440)
    }
  }
  mark()
  atlas.onclick = () => {
    const opening = routes.hidden
    clear()
    routes.hidden = !opening
    atlas.setAttribute('aria-expanded', String(opening))
  }
  for (const [i, b] of routes.querySelectorAll('button').entries())
    b.onclick = () => {
      clear()
      options.travel(i)
    }
  function closeMenu() {
    el('#nextBoat').hidden = true
    routes.hidden = true
    atlas.setAttribute('aria-expanded', 'false')
    list.hidden = true
    theme.setAttribute('aria-expanded', 'false')
  }
  function clear() {
    options.unhover()
    closeMenu()
    hideSearch()
  }
  setupClimate(theme, list, options.season, closeMenu)
  theme.onclick = () => {
    if (!list.hidden) {
      closeMenu()
      return
    }
    clear()
    list.hidden = false
    theme.setAttribute('aria-expanded', 'true')
  }
  document.addEventListener('pointerdown', (e) => {
    if (!(e.target as Element).closest('.choose,#atlas,#routes')) closeMenu()
  })
  sound.onclick = () => {
    sounds = !sounds
    options.mute(sounds)
    sound.innerHTML = svg(sounds ? Volume2 : VolumeX)
    sound.setAttribute('aria-pressed', String(sounds))
    sound.dataset.hint = sounds ? '关闭音效' : '开启音效'
    sound.setAttribute('aria-label', sound.dataset.hint)
    options.tone()
  }
  function hide(value: boolean) {
    clear()
    if (modal.open) modal.close()
    quiet = value
    main.hidden = quiet
    options.quiet(value)
    main.classList.toggle('return', !value)
  }
  el('#hide').onclick = () => hide(true)
  function openSearch() {
    if (quiet || modal.open) return
    clear()
    controls.hidden = true
    search.hidden = false
    query.focus()
  }
  el('#find').onclick = openSearch
  search.onpointerdown = (e) => {
    if (e.target !== query) {
      e.preventDefault()
      query.focus()
    }
  }
  search.addEventListener('focusout', () => {
    queueMicrotask(() => {
      if (!search.contains(document.activeElement)) hideSearch()
    })
  })
  search.onsubmit = (e) => {
    e.preventDefault()
    const s = query.value.trim()
    if (!s) {
      query.focus()
      return
    }
    const target = normalize(s) ?? searchURL(s)
    options.open(target)
  }
  document.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement && e.key !== 'Escape') return
    if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey || modal.open) return
    if (e.key === 'Escape') {
      e.preventDefault()
      if (quiet) hide(false)
      else if (list.hidden && search.hidden) options.resetView()
      clear()
      return
    }
    if (!search.hidden || e.repeat) return
    if (/^[1-6]$/.test(e.key)) {
      clear()
      options.travel(Number(e.key) - 1)
      return
    }
    if (e.key.toLowerCase() === 'h') {
      hide(!quiet)
      return
    }
    if (e.key === '/' && !quiet) {
      e.preventDefault()
      openSearch()
    }
  })
  function dialog(title: string, html: string, back?: () => void) {
    clear()
    preview.stop()
    modal.innerHTML = `
      <header>${back ? button('back', '返回', ChevronLeft) : ''}<h2 id="modal-heading">${title}</h2>${button('close', '关闭', X)}</header>
      ${html}`
    if (back) el('#back').onclick = back
    el('#close').onclick = () => modal.close()
    if (!modal.open) modal.showModal()
  }
  modal.onclose = () => preview.stop()
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return
    const box = modal.getBoundingClientRect()
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
      modal.close()
  })
  function confirm(title: string, caption: string, yes: string, accept: () => void, back: () => void) {
    dialog(
      title,
      `
      <p class="prompt"></p>
      <div class="actions">
        <button class="secondary" id="cancel">取消</button>
        <button class="danger" id="confirm">${yes}</button>
      </div>`,
    )
    el('.prompt').textContent = caption
    el('#cancel').onclick = back
    el('#confirm').onclick = accept
  }
  function remove(p: Resident, back: () => void) {
    confirm(
      '删除村民',
      `确定要从岛上移除「${p.name}」和对应的书签吗？`,
      '删除',
      () => {
        options.change(options.data().filter((d) => d.id !== p.id))
        manage()
      },
      back,
    )
  }
  function manage() {
    dialog(
      islands[options.current()].name + ' · 村民',
      `
      <label class="switch">显示头顶昵称<input type="checkbox" id="showNames"></label><div id="list"></div>
      <div class="actions">
        <button id="restore" class="subtle">${svg(RotateCcw, 16)}恢复默认</button>
        <button id="create" class="primary">${svg(UserRoundPlus, 17)}新增村民</button>
      </div>`,
    )
    const toggle = el<HTMLInputElement>('#showNames')
    toggle.checked = main.dataset.labels !== 'off'
    toggle.onchange = () => {
      main.dataset.labels = toggle.checked ? 'on' : 'off'
      try {
        localStorage.setItem('islet.labels', main.dataset.labels)
      } catch {}
    }
    const container = el('#list')
    for (const p of options.data()) {
      const row = document.createElement('div')
      row.className = 'person-row'
      const link = document.createElement('button')
      link.className = 'person-link'
      link.append(website(p))
      link.title = p.url
      link.onclick = () => options.open(p.url)
      const area = document.createElement('span')
      area.textContent = areasHere()[p.area]
      const edit = document.createElement('button')
      edit.className = 'icon'
      edit.innerHTML = svg(Pencil, 17)
      edit.setAttribute('aria-label', '编辑 ' + p.name)
      edit.onclick = () => form(p, manage)
      const del = document.createElement('button')
      del.className = 'icon delete'
      del.innerHTML = svg(Trash2, 17)
      del.setAttribute('aria-label', '删除 ' + p.name)
      del.onclick = () => remove(p, manage)
      row.append(link, area, edit, del)
      container.append(row)
    }
    if (!options.data().length)
      container.innerHTML = '<p class="prompt">岛上还没有村民，邀请第一位居民吧。</p>'
    el('#restore').onclick = () =>
      confirm(
        '恢复默认村民',
        '当前岛的书签和人物外观将替换为最初的 10 位村民。',
        '恢复默认',
        () => {
          options.change([], 'reset')
          modal.close()
        },
        manage,
      )
    el('#create').onclick = () => form(undefined, manage)
  }
  function form(item?: Resident, back?: () => void) {
    const local = islandRoles(options.current())
    const choices = options.current() ? [...local, ...islandRoles(0)] : local
    const first = local[0]
    const p: Resident = item
      ? { ...item }
      : {
          name: '',
          url: '',
          area: 'field',
          role: first,
          coat: jobs[first].coat,
          hat: jobs[first].hat,
          id: Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
        }
    dialog(
      islands[options.current()].name + ' · ' + (item ? '编辑村民' : '新增村民'),
      `
      <form id="resident">
        <div class="fields">
          <label>网站名称<input name="name" required placeholder="例如，海岛日记" autocomplete="off" maxlength="48"></label>
          <label>村民昵称<input name="nickname" maxlength="16" placeholder="留空使用网站名称" autocomplete="off"></label>
          <label>网站链接<div class="address">${svg(Globe2, 17)}<input name="url" type="text" required inputmode="url" placeholder="https://example.com" autocomplete="off" spellcheck="false" maxlength="4096"></div></label>
          <div class="character">
            <div id="portrait"></div>
            <div class="traits">
              <div><label for="job">职业</label><button type="button" id="random">${svg(Shuffle, 14)}随机外观</button></div>
              <select id="job">${choices
                .map(v => `<option value="${v}">${jobs[v].name}</option>`)
                .join('')}</select>
              <div class="dyes">${['帽子', '服装'].map((n, i) => `<label><input id="${i ? 'coat' : 'hat'}" aria-label="${n}颜色" type="color">${n}</label>`).join('')}</div>
            </div>
          </div>
          <fieldset><legend>活动区域</legend><div class="zones">${Object.entries(areasHere())
            .map(([v, n]) => `<button type="button" data-zone="${v}">${n}</button>`)
            .join('')}</div></fieldset>
        </div>
        <div class="actions">
          ${item ? '<button type="button" class="subtle delete" id="remove">' + svg(Trash2, 16) + '删除村民</button>' : ''}
          <button type="submit" class="primary">${svg(item ? Check : Plus, 18)}${item ? '保存修改' : '加入海岛'}</button>
        </div>
      </form>`,
      back,
    )
    const name = el<HTMLInputElement>('[name="name"]'),
      url = el<HTMLInputElement>('[name="url"]')
    name.value = p.name
    const nickname = el<HTMLInputElement>('[name="nickname"]')
    nickname.value = p.nickname || ''
    url.value = p.url
    name.oninput = url.oninput = () => {
      name.setCustomValidity('')
      url.setCustomValidity('')
    }
    const job = el<HTMLSelectElement>('#job'),
      hat = el<HTMLInputElement>('#hat'),
      coat = el<HTMLInputElement>('#coat')
    function refresh() {
      job.value = p.role
      hat.value = p.hat
      coat.value = p.coat
      preview.render(el('#portrait'), p)
    }
    refresh()
    let customColors = !!item
    job.onchange = () => {
      p.role = job.value as Resident['role']
      if (!customColors && options.current()) {
        p.hat = jobs[p.role].hat
        p.coat = jobs[p.role].coat
      }
      refresh()
    }
    hat.oninput = coat.oninput = () => {
      customColors = true
      p.hat = hat.value
      p.coat = coat.value
      refresh()
    }
    const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)]
    el('#random').onclick = () => {
      p.role = pick(local)
      p.hat = pick(palette)
      p.coat = pick(palette.filter((c) => c !== p.hat))
      options.tone(720)
      refresh()
    }
    const zones = [...modal.querySelectorAll<HTMLButtonElement>('[data-zone]')]
    function zone(a: Area) {
      p.area = a
      zones.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.zone === a)))
    }
    zone(p.area)
    zones.forEach((b) => (b.onclick = () => zone(b.dataset.zone as Area)))
    if (item) el('#remove').onclick = () => remove(p, () => form(p, back))
    el<HTMLFormElement>('#resident').onsubmit = (e) => {
      e.preventDefault()
      const valid = normalize(url.value)
      if (!name.value.trim()) {
        name.setCustomValidity('请输入网站名称')
        name.reportValidity()
        return
      }
      if (!valid) {
        url.setCustomValidity('请填写可访问的 HTTP 或 HTTPS 网址')
        url.reportValidity()
        return
      }
      p.nickname = nickname.value.trim()
      p.name = name.value.trim()
      p.url = valid
      const data = options.data()
      modal.close()
      options.change(item ? data.map((d) => (d.id === p.id ? p : d)) : [...data, p], p.id)
      options.tone(810)
    }
    if (!item) name.focus()
  }
  el('#add').onclick = () => form()
  el('#manage').onclick = manage
  preferences(dialog, message, () => {
    closeMenu()
    if (!enabledIslands().includes(options.current())) {
      modal.close()
      options.travel(0)
    } else mark()
  }, options.quality)
  return {
    form,
    showTip,
    placeTip,
    message,
    mark,
    blocked: () => !routes.hidden || modal.open || !search.hidden || !list.hidden,
    quiet: () => quiet,
    restore: () => hide(false),
    clear,
  }
}
