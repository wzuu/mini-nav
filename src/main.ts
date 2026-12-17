import './style.css'
import { createWorld } from './world/scene'
import { defaults, isPeopleKey, readPeople, savePeople, type Resident } from './bookmarks'
import { createUI, el } from './chrome'

const canvas = el<HTMLCanvasElement>('#island')
const webgl = canvas.getContext('webgl2', { alpha: false, antialias: false })
// If hardware acceleration is unavailable the bookmarks and search still work.
const world = webgl
  ? createWorld(canvas)
  : {
      view: { yaw: 0, pitch: 0.595, zoom: 1 },
      people: {
        sync: () => {},
        hit: () => undefined,
        focus: () => {},
        select: () => {},
        anchor: () => null,
        hide: () => {},
      },
      setTheme: () => {},
    }
const { people, view } = world
let residents = readPeople()
people.sync(residents)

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
const resetView = () => Object.assign(view, { yaw: 0, pitch: 0.595, zoom: 1 })
function open(url: string) {
  if (navigating) return
  navigating = true
  el('#tip').classList.add('visit')
  tone(880)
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
  people.select()
  people.focus(hovering)
  canvas.classList.toggle('aiming', !!p)
  ui.showTip(p)
  updateAnchor()
}
function updateAnchor() {
  const a = people.anchor(hovering || announce)
  if (a) ui.placeTip(a.x, a.y)
}
function change(data: Resident[], added = '') {
  highlight()
  residents = added === 'reset' ? defaults.slice() : data
  people.sync(residents, added)
  if (!savePeople(residents)) ui.message('存储不可用，本次修改仅在当前页面生效')
  const person = residents.find((p) => p.id === added)
  if (!person) return
  announce = added
  people.select(added)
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
const ui = createUI({
  data: () => residents,
  change,
  season: world.setTheme,
  quiet: people.hide,
  tone,
  mute: (on) => (enabled = on),
  resetView,
  open,
  unhover: () => highlight(),
})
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
  el('#hide').hidden = true
}
window.addEventListener('storage', (e) => {
  if (isPeopleKey(e.key)) {
    highlight()
    residents = readPeople()
    people.sync(residents)
  }
})

const pressed = new Map<number, { x: number; y: number }>()
let start = { x: 0, y: 0, yaw: 0, pitch: 0 },
  dragging = false,
  down: Resident | undefined
let previousDistance = 0,
  longPress = 0
function distance() {
  const [a, b] = [...pressed.values()]
  return Math.hypot(a.x - b.x, a.y - b.y)
}
function zoom(f: number) {
  const max = innerWidth < innerHeight ? 1.26 : 1.115
  view.zoom = Math.min(max, Math.max(0.82, view.zoom * f))
}
function hit(e: PointerEvent | MouseEvent) {
  return people.hit(e.clientX, e.clientY, 'pointerType' in e && e.pointerType !== 'mouse')
}
canvas.addEventListener('pointerdown', (e) => {
  if (navigating || e.button !== 0) return
  if (ui.blocked()) {
    ui.clear()
    return
  }
  pressed.set(e.pointerId, { x: e.clientX, y: e.clientY })
  canvas.setPointerCapture(e.pointerId)
  if (pressed.size > 1) {
    dragging = true
    previousDistance = distance()
    highlight()
    clearTimeout(longPress)
    return
  }
  start = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch }
  dragging = false
  down = ui.quiet() ? undefined : hit(e)
  if (down) {
    highlight(down)
    if (e.pointerType === 'touch')
      longPress = window.setTimeout(() => {
        if (down && !dragging) {
          dragging = true
          ui.form(down)
        }
      }, 570)
  }
})
canvas.addEventListener('pointermove', (e) => {
  if (navigating) return
  const { clientX: x, clientY: y } = e
  if (!pressed.has(e.pointerId)) {
    if (!ui.blocked() && !ui.quiet() && e.pointerType === 'mouse') highlight(hit(e))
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
  clearTimeout(longPress)
  canvas.classList.add('dragging')
  highlight()
  view.yaw = Math.max(-0.51, Math.min(0.51, start.yaw - dx * 0.0046))
  view.pitch = Math.max(0.46, Math.min(0.705, start.pitch + dy * 0.0028))
})
canvas.addEventListener('pointerleave', () => {
  if (!pressed.size) highlight()
})
canvas.addEventListener('pointercancel', () => {
  pressed.clear()
  previousDistance = 0
  clearTimeout(longPress)
  highlight()
  canvas.classList.remove('dragging')
})
canvas.addEventListener('pointerup', (e) => {
  if (!pressed.delete(e.pointerId) || pressed.size) return
  previousDistance = 0
  clearTimeout(longPress)
  canvas.classList.remove('dragging')
  if (dragging || ui.blocked()) return
  if (ui.quiet()) {
    ui.restore()
    return
  }
  if (down) {
    open(down.url)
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
  clearTimeout(longPress)
  if (ui.blocked() || ui.quiet() || (dragging && pressed.size)) return
  const p = hit(e)
  if (p) ui.form(p)
})
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    if (!ui.blocked()) {
      highlight()
      zoom(Math.exp(-e.deltaY * 0.00075))
    }
  },
  { passive: false },
)
function track() {
  if (!document.hidden && (hovering || announce)) updateAnchor()
  requestAnimationFrame(track)
}
requestAnimationFrame(track)
