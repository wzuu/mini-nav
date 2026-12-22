import { photography } from './photo'
import { studio } from './studio'
import { ambience } from './ambient'
import { archive, remember } from './storage'
import type { Toss } from './world/toss'
import { lastIsland } from './islands'
import './style.css'
import './liquid.css'
import './navigation.css'
import './widgets.css'
import { adjacentIsland, currentQuality, enabledIslands, useNewTab } from './preferences'
import { createWorld, prepareModels } from './world/scene'
import { defaultPeople, peopleKey, readPeople, savePeople, type Resident } from './bookmarks'
import { createUI, el } from './chrome'

let island = lastIsland(enabledIslands())
const canvas = el<HTMLCanvasElement>('#island')
const webgl = canvas.getContext('webgl2', {
  alpha: false,
  antialias: false,
  powerPreference: 'high-performance',
})
if (webgl && island === 0 && currentQuality() !== 'fine') {
  await Promise.race([prepareModels(), new Promise((resolve) => setTimeout(resolve, 750))])
}
if (!webgl) document.documentElement.dataset.webgl = 'off'
// If hardware acceleration is unavailable the bookmarks and search still work.
const world = webgl
  ? createWorld(canvas, island, currentQuality())
  : {
      view: { yaw: 0, pitch: 0.595, zoom: 1 },
      people: {
        sync: () => {},
        hit: () => undefined,
        grab: () => undefined,
        focus: () => {},
        select: () => {},
        anchor: () => null,
      },
      hidePeople: () => {},
      setTheme: () => {},
      setQuality: () => {},
      slide: () => {},
      cancelSlide: () => {},
      moving: () => false,
      boatAt: () => false,
      buildingAt: () => undefined,
      pinAt: () => undefined,
    }
const { view } = world
let residents = readPeople(island)
world.people.sync(residents)

let audio: AudioContext | undefined,
  enabled = false
function tone(frequency = 610) {
  if (!enabled || !window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') void audio.resume()
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime
  osc.frequency.value = frequency
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.038, now + 0.017)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.43)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start()
  osc.stop(now + 0.46)
}
let hovering = '',
  navigating = false,
  announce = '',
  announceTimer = 0
const resetView = (switching = false) => {
  const { yaw, pitch, zoom } = studio.layouts[island]
  view.yaw = yaw
  view.pitch = pitch
  if (!switching || studio.sharedZoom === null) view.zoom = studio.sharedZoom ?? zoom
}
resetView()
ambience()
function open(url: string) {
  if (navigating) return
  remember(url)
  navigating = true
  el('#tip').classList.add('visit')
  tone(880)
  if (useNewTab()) {
    window.open(url, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => {
      navigating = false
      el('#tip').classList.remove('visit')
      ui.clear()
    }, 160)
    return
  }
  window.setTimeout(() => location.assign(url), 150)
}
window.addEventListener('pageshow', () => {
  navigating = false
  el('#tip').classList.remove('visit')
  ui.clear()
})
function highlight(p?: Resident) {
  if (navigating || (hovering === (p?.id ?? '') && !announce)) return
  if (p && hovering !== p.id) tone(648)
  hovering = p?.id ?? ''
  announce = ''
  world.people.select()
  world.people.focus(hovering)
  canvas.classList.toggle('aiming', !!p)
  ui.showTip(p)
  updateAnchor()
}
function updateAnchor() {
  const a = world.people.anchor(hovering || announce)
  if (a) ui.placeTip(a.x, a.y)
}
function change(data: Resident[], added = '') {
  highlight()
  if (JSON.stringify(residents) !== JSON.stringify(readPeople(island))) {
    ui.message('数据已变化，请重新操作')
    refresh()
    return
  }
  const removed = residents.filter((p) => added === 'reset' || !data.some((v) => v.id === p.id))
  try {
    archive(island, removed)
  } catch {
    ui.message('回收站写入失败，未删除')
    return
  }
  residents = added === 'reset' ? defaultPeople(island) : data
  world.people.sync(residents, added)
  if (!savePeople(island, residents)) ui.message('存储不可用，本次修改仅在当前页面生效')
  const person = residents.find((p) => p.id === added)
  if (!person) return
  announce = added
  world.people.select(added)
  clearTimeout(announceTimer)
  requestAnimationFrame(() => {
    if (announce !== added) return
    updateAnchor()
    ui.showTip(person)
    announceTimer = window.setTimeout(() => {
      if (announce === added) highlight()
    }, 1900)
  })
}
function travel(n: number, dir?: number) {
  if (!enabledIslands().includes(n)) return
  if (dir === undefined && pressed.size) cancelGesture()
  ui.clear()
  el('#nextBoat').hidden = true
  if (n === island) {
    if (axis === 'slide') world.cancelSlide()
    return
  }
  world.slide(n, dir ?? (n > island ? 1 : -1))
  island = n
  resetView(true)
  residents = readPeople(island)
  world.people.sync(residents)
  ui.mark(true)
  tone(490)
  try {
    localStorage.setItem('islet.island', String(n))
  } catch {}
}
function refresh() {
  highlight()
  residents = readPeople(island)
  world.people.sync(residents)
}
const ui = createUI({
  refresh,
  view: () => ({ ...view }),
  locate(id, p) {
    travel(id)
    resetView(true)
    setTimeout(() => {
      if (island === id) {
        highlight(p)
        setTimeout(() => {
          if (hovering === p.id) highlight()
        }, 2800)
      }
    }, 720)
  },
  travel,
  current: () => island,
  data: () => residents,
  change,
  quality: world.setQuality,
  season: world.setTheme,
  quiet: world.hidePeople,
  tone,
  mute: (on) => (enabled = on),
  resetView,
  open,
  unhover: () => highlight(),
})
if ('renderIsland' in world)
  photography(
    world,
    (on) => ui.hide(on, true),
    () => island,
  )
else el('#photo').hidden = true
if (!webgl) {
  el('#ui').insertAdjacentHTML(
    'beforeend',
    `<section class="glass help">
    <h2>无法开启 3D 场景</h2>
    <p>请在浏览器中启用硬件加速，使用支持 WebGL 2 的设备重新打开页面。</p>
    <button class="primary" id="fallback-list">查看网站书签</button>
  </section>`,
  )
  el('#fallback-list').onclick = () => el('#manage').click()
  el('.choose').hidden = true
  el('#stats').hidden = true
}
window.addEventListener('storage', (e) => {
  if (e.key === peopleKey(island)) {
    highlight()
    residents = readPeople(island)
    world.people.sync(residents)
  }
})

const pressed = new Map<number, { x: number; y: number }>()
let start = { x: 0, y: 0, yaw: 0, pitch: 0 },
  dragging = false,
  down: Resident | undefined
let axis = '',
  delta = 0,
  boat = false
function abortSwipe() {
  if (axis === 'slide') world.cancelSlide()
  axis = ''
  delta = 0
}
let previousDistance = 0
let held: Toss | undefined
let pressedAt = 0
let holdTimer = 0
function liftResident() {
  if (!down || axis || pressed.size !== 1) return
  held = world.people.grab(down.id, start.x, start.y, pressedAt)
  if (!held) return
  axis = 'grab'
  highlight()
  canvas.classList.add('dragging')
}
function releaseResident(cancel: boolean) {
  clearTimeout(holdTimer)
  held?.release(performance.now(), cancel)
  held = undefined
}
function cancelGesture() {
  releaseResident(true)
  abortSwipe()
  pressed.clear()
  previousDistance = 0
  down = undefined
  highlight()
  canvas.classList.remove('dragging')
}
function distance() {
  const [a, b] = [...pressed.values()]
  return Math.hypot(a.x - b.x, a.y - b.y)
}
function zoom(f: number) {
  const max = 2.5
  view.zoom = Math.min(max, Math.max(0.82, view.zoom * f))
}
function hit(e: PointerEvent | MouseEvent) {
  return world.people.hit(e.clientX, e.clientY, 'pointerType' in e && e.pointerType !== 'mouse')
}
canvas.addEventListener('pointerdown', (e) => {
  if (navigating || e.button !== 0) return
  el('#nextBoat').hidden = true
  if (world.moving() && !pressed.size && axis !== 'slide') return
  if (ui.blocked()) {
    ui.clear()
    return
  }
  pressed.set(e.pointerId, { x: e.clientX, y: e.clientY })
  canvas.setPointerCapture(e.pointerId)
  if (pressed.size > 1) {
    dragging = true
    releaseResident(true)
    abortSwipe()
    previousDistance = distance()
    highlight()
    return
  }
  start = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch }
  dragging = false
  axis = e.shiftKey ? 'rotate' : ''
  delta = 0
  boat = enabledIslands().length > 1 && world.boatAt(e.clientX, e.clientY)
  down = ui.quiet() ? undefined : hit(e)
  if (down) {
    highlight(down)
    pressedAt = performance.now()
    if (!axis && e.pointerType === 'touch')
      holdTimer = window.setTimeout(() => {
        liftResident()
        if (held) ui.message('松开编辑村民')
      }, 570)
  }
})
canvas.addEventListener('pointermove', (e) => {
  if (navigating) return
  const { clientX: x, clientY: y } = e
  if (!pressed.has(e.pointerId)) {
    if (!world.moving() && !ui.blocked() && !ui.quiet() && e.pointerType === 'mouse') {
      const p = hit(e)
      highlight(p)
      const onBoat = !p && enabledIslands().length > 1 && world.boatAt(x, y)
      canvas.classList.toggle('aiming', !!p || onBoat)
      const hint = el('#nextBoat')
      hint.hidden = !onBoat
      if (onBoat) {
        hint.style.left = x + 'px'
        hint.style.top = y - 20 + 'px'
      }
    }
    return
  }
  pressed.set(e.pointerId, { x, y })
  if (pressed.size > 1) {
    const d = distance()
    zoom(d / Math.max(1, previousDistance))
    previousDistance = d
    return
  }
  const dx = x - start.x,
    dy = y - start.y
  if (previousDistance > 0 || (Math.hypot(dx, dy) < 6 && !dragging)) return
  dragging = true
  clearTimeout(holdTimer)
  if (down && !axis) liftResident()
  if (held) {
    held.drag(x, y, performance.now())
    return
  }
  canvas.classList.add('dragging')
  highlight()
  if (!axis) axis = Math.abs(dx) > Math.abs(dy) ? (enabledIslands().length > 1 ? 'slide' : 'rotate') : 'tilt'
  if (axis === 'slide') {
    delta = dx
    if (Math.abs(dx) < 3) {
      world.cancelSlide()
      return
    }
    const dir = dx < 0 ? 1 : -1
    world.slide(adjacentIsland(island, dir), dir, Math.min(0.96, Math.abs(dx) / (innerWidth * 0.72)))
    return
  }
  if (axis === 'rotate') view.yaw = Math.max(-0.51, Math.min(0.51, start.yaw - dx * 0.0046))
  view.pitch = Math.max(0.46, Math.min(0.705, start.pitch + dy * 0.0028))
})
canvas.addEventListener('pointerleave', () => {
  el('#nextBoat').hidden = true
  if (!pressed.size) highlight()
})
// Canvas taps are handled by pointerup. A synthesized click after touchend
// could otherwise hit the edit dialog opened by a stationary long press.
canvas.addEventListener(
  'touchend',
  (e) => {
    if (e.cancelable) e.preventDefault()
  },
  { passive: false },
)
canvas.addEventListener('pointercancel', cancelGesture)
canvas.addEventListener('lostpointercapture', (e) => {
  if (pressed.has(e.pointerId)) cancelGesture()
})
window.addEventListener('blur', cancelGesture)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && pressed.size) cancelGesture()
})
canvas.addEventListener('pointerup', (e) => {
  if (!pressed.delete(e.pointerId) || pressed.size) return
  previousDistance = 0
  clearTimeout(holdTimer)
  canvas.classList.remove('dragging')
  if (held) {
    const edit = e.pointerType === 'touch' && !dragging
    releaseResident(!dragging)
    axis = ''
    if (edit && down && !ui.blocked()) ui.form(down)
    else if (dragging && down && (down.mode === 'fixed' || e.altKey)) {
      const pin = world.pinAt(e.clientX, e.clientY)
      if (pin && JSON.stringify(residents.find((p) => p.id === down?.id)) === JSON.stringify(down))
        change(residents.map((p) => (p.id === down?.id ? { ...p, mode: 'fixed', pin } : p)))
      else ui.message('请选择岛内空地')
    } else if (dragging) tone(525)
    return
  }
  if (axis === 'slide') {
    const dir = delta < 0 ? 1 : -1
    if (Math.abs(delta) > Math.min(innerWidth * 0.16, 112)) travel(adjacentIsland(island, dir), dir)
    else world.cancelSlide()
    axis = ''
    return
  }
  if (dragging || ui.blocked()) return
  if (boat && !down) {
    travel(adjacentIsland(island, 1), 1)
    return
  }
  if (ui.quiet()) {
    ui.restore()
    return
  }
  if (down) {
    open(down.url)
    return
  }
  const area = world.buildingAt(e.clientX, e.clientY)
  if (area) {
    ui.manage(area)
    return
  }
  const ripple = document.createElement('span')
  ripple.className = 'ripple'
  ripple.style.left = e.clientX + 'px'
  ripple.style.top = e.clientY + 'px'
  el('#ui').append(ripple)
  window.setTimeout(() => ripple.remove(), 900)
  tone(370)
})
canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault()
  if (held || (e instanceof PointerEvent && e.pointerType === 'touch')) return
  if (world.moving() || ui.blocked() || ui.quiet() || (dragging && pressed.size)) return
  const p = hit(e)
  if (p) ui.form(p)
})
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    if (!ui.blocked() && !held) {
      highlight()
      zoom(Math.exp(-e.deltaY * 0.00075))
    }
  },
  { passive: false },
)
window.addEventListener('studio', () => {
  previous = []
})
let previous: Resident[] = []
window.addEventListener('storage', (e) => {
  if (e.key === 'islet.labels') el('#ui').dataset.labels = e.newValue || 'on'
})
const labels = el('#labels')
// Width changes only with text, fonts or responsive styles. Reading offsetWidth
// after writing transforms every frame forces a synchronous layout.
const widths = new WeakMap<Element, number>()
const transforms = new WeakMap<Element, string>()
const measure = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const width = entry.borderBoxSize[0]?.inlineSize ?? (entry.target as HTMLElement).offsetWidth
    if (width) widths.set(entry.target, Math.round(width))
  }
})
let lastTrack = 0
function track(now: number) {
  if (
    now - lastTrack < (residents.length > 30 ? 65 : studio.pace === 2 ? 100 : 30) &&
    !pressed.size &&
    !hovering
  ) {
    requestAnimationFrame(track)
    return
  }
  lastTrack = now
  const moving = world.moving()
  if (labels.hidden !== moving) labels.hidden = moving
  if (!labels.hidden && !document.hidden && !ui.quiet() && el('#ui').dataset.labels !== 'off') {
    if (previous !== residents) {
      previous = residents
      measure.disconnect()
      labels.replaceChildren(
        ...residents.map((p) => {
          const span = document.createElement('button')
          span.type = 'button'
          span.title = p.name + ' · ' + new URL(p.url).hostname
          span.onclick = () => open(p.url)
          span.oncontextmenu = (e) => {
            e.preventDefault()
            ui.form(p)
          }
          span.onpointerenter = () => world.people.focus(p.id)
          span.onpointerleave = () => world.people.focus(hovering)
          span.onfocus = () => world.people.focus(p.id)
          span.onblur = () => world.people.focus(hovering)
          const site = ui.website(p)
          site.lastElementChild!.textContent = p.nickname || p.name
          span.append(site)
          measure.observe(span)
          return span
        }),
      )
    }
    const boxes: number[][] = []
    const compact = innerWidth < 660
    const height = studio.label === 1 ? 24 : studio.label === 2 ? 16 : compact ? 17 : 21
    // Reserve room for faces when two villagers pass one another.
    const anchors = residents.map((p) => world.people.anchor(p.id))
    for (const a of anchors) {
      if (a) boxes.push([a.x, a.y + 11 + a.unit * 0.5 + height / 2, a.unit * 0.5])
    }
    residents.forEach((p, i) => {
      const node = labels.children[i] as HTMLElement,
        a = anchors[i]
      const hidden =
        !a || (i >= 30 && !p.favorite && view.zoom < 1.45) || p.id === hovering || p.id === announce
      if (node.hidden !== hidden) node.hidden = hidden
      if (!a || node.hidden) return
      const width = widths.get(node) ?? 60
      let x = a.x,
        y = a.y + 10
      // Prefer a small horizontal displacement over stacking distant labels.
      for (let row = 0; row <= boxes.length; row++) {
        // Most labels fit at their anchor. Only build candidates on collision.
        const space = (w: number) => (w + width) / 2 + 3
        if (!boxes.some(([u, v, w]) => Math.abs(v - y) < height && Math.abs(a.x - u) < space(w))) break
        const close = boxes.filter(([, v]) => Math.abs(v - y) < height)
        const options = [a.x, ...close.flatMap(([u, , w]) => [u - space(w), u + space(w)])]
        const best = options
          .filter(
            (cx) =>
              Math.abs(cx - a.x) <= width * 0.57 + 4 &&
              close.every(([u, , w]) => Math.abs(cx - u) >= space(w)),
          )
          .sort((l, r) => Math.abs(l - a.x) - Math.abs(r - a.x))[0]
        if (best !== undefined) {
          x = best
          break
        }
        y -= height
      }
      // Keep the nickname readable when a throw reaches the screen edges.
      let motion = ''
      if (a.toss) {
        x = Math.max(width / 2 + 5, Math.min(innerWidth - width / 2 - 5, x))
        y = Math.max(height + 6, y - a.unit * 0.14 * a.toss.lift)
        motion = ' rotate(' + Math.round(-a.toss.roll * 11) + 'deg) scale(' + (1 + 0.12 * a.toss.squash) + ')'
      }
      boxes.push([x, y, width])
      const transform =
        'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) translate(-50%,-100%)' + motion
      if (transforms.get(node) !== transform) {
        node.style.transform = transform
        transforms.set(node, transform)
      }
    })
  }

  if (!document.hidden && (hovering || announce)) updateAnchor()
  requestAnimationFrame(track)
}
requestAnimationFrame(track)

requestAnimationFrame(() => {
  const loading = document.getElementById('loading')!
  const reveal = () => {
    canvas.removeAttribute('data-glass-skip')
    loading.remove()
  }
  const fallback = () => {
    loading.classList.add('ready')
    setTimeout(reveal, 450)
  }
  if (!webgl || matchMedia('(prefers-reduced-motion: reduce)').matches) return fallback()
  const deadline = setTimeout(fallback, 2200)
  import('./vendor/liquid-glass/glass-sweep')
    .then(({ sweepPage }) => {
      if (!loading.isConnected || loading.classList.contains('ready')) return
      const mill = loading.querySelector('svg')!.getBoundingClientRect()
      canvas.setAttribute('data-glass-skip', '')
      const playing = sweepPage({
        at: { x: mill.left + mill.width / 2, y: mill.top + mill.height / 2 },
        from: 'center',
        colors: ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff'],
        work: Promise.resolve(),
        change: () => {
          clearTimeout(deadline)
          reveal()
          // The wave snapshots the new page synchronously, outside the regular WebGL frame.
          if ('renderIsland' in world) world.renderIsland()
        },
      })
      if (!playing) {
        clearTimeout(deadline)
        fallback()
      }
    })
    .catch(() => {
      clearTimeout(deadline)
      fallback()
    })
})
