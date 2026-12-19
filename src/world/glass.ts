import { studio } from '../studio'
import { bindGlassControls } from './glass-controls'
import {
  getGlassEngine,
  SPRINGS,
  stepSpring,
  type GlassEngine,
  type GlassView,
  type Rgb,
} from '../vendor/liquid-glass/engine'
import type { Quality } from '../preferences'

const ids = [
  'clock',
  'controls',
  'searchbar',
  'theme',
  'sound',
  'hide',
  'settings',
  'customize',
  'arrival',
  'nextBoat',
  'tip',
]

// Original Liquid Glass engine, with the rendered island as its backdrop instead of a DOM snapshot.
function mount(engine: GlassEngine, host: HTMLElement, picture: HTMLCanvasElement) {
  const events = new AbortController()
  const { signal } = events
  const clock = host.id === 'clock'
  const card = host.matches('#zhiyi article')
  const frostedPanel = host.matches('#arrival,#nextBoat,#tip')
  const panel = clock || card || frostedPanel
  const canvas = document.createElement('canvas')
  canvas.className = 'optics'
  canvas.setAttribute('aria-hidden', 'true')
  if (panel && !card) {
    const pin = () => {
      canvas.style.translate = '0 ' + host.scrollTop + 'px'
    }
    host.addEventListener('scroll', pin, { signal, passive: true })
    pin()
  }
  const press = { x: 0, v: 0 },
    horizontal = { ...press },
    vertical = { ...press }
  let down = false
  let hover = false
  const release = () => {
    down = false
    engine.wake()
  }
  if (!panel) {
    host.addEventListener(
      'pointerenter',
      (e) => {
        hover = e.pointerType !== 'touch'
        engine.wake()
      },
      { signal },
    )
    host.addEventListener(
      'pointerleave',
      () => {
        hover = false
        release()
      },
      { signal },
    )
    host.addEventListener(
      'pointerdown',
      () => {
        down = true
        engine.wake()
      },
      { signal },
    )
    host.addEventListener('pointercancel', release, { signal })
    window.addEventListener('pointerup', release, { signal })
    window.addEventListener('blur', release, { signal })
  }
  const view: GlassView = {
    canvas,
    ctx: canvas.getContext('2d')!,
    dirty: true,
    visible: false,
    button: !panel,
    step(dt, reduced) {
      const advance = (s: typeof press, target: number, spring: Parameters<typeof stepSpring>[2]) => {
        if (!reduced) return stepSpring(s, target, spring, dt)
        s.x = s.v = 0
        return false
      }
      const pressing = advance(press, +down, SPRINGS.press)
      const x = advance(horizontal, +(hover && !down), SPRINGS.hoverX)
      const y = advance(vertical, +(hover && !down), SPRINGS.hoverY)
      return pressing || x || y
    },
    lens() {
      const box = host.getBoundingClientRect()
      const w = panel ? host.clientWidth : box.width
      const h = panel ? host.clientHeight : box.height
      if (!w || !h) return null
      const size = panel ? Math.min(h, card ? 56 : 100) : h
      const pad = panel ? 0 : Math.ceil(size * 0.85)
      const width = w + pad * 2,
        height = h + pad * 2
      const pc = Math.min(1, Math.max(0, press.x))
      const hx = (w / 2) * (1 + press.x * 0.08) + horizontal.x * size * 0.08
      const hy = (h / 2) * (1 + press.x * 0.08) + vertical.x * size * 0.08
      const radius = panel ? parseFloat(getComputedStyle(host).borderTopLeftRadius) : Math.min(hx, hy)
      const unit = size / 120
      const dark = !frostedPanel && document.getElementById('ui')!.dataset.period === 'night'
      const color: Rgb = dark ? [0.08, 0.13, 0.19] : [1, 1, 1]
      const surface: Rgb = dark ? [0.09, 0.24, 0.34] : [0.51, 0.81, 0.88]
      const paint = (ctx: CanvasRenderingContext2D, reach = 0) => {
        ctx.fillStyle = dark ? '#173d57' : '#86d3dd'
        ctx.fillRect(-reach, -reach, width + reach * 2, height + reach * 2)
        ctx.drawImage(picture, pad - box.left, pad - box.top, innerWidth, innerHeight)
      }
      return {
        left: panel ? 0 : -pad - host.clientLeft,
        top: panel ? 0 : -pad - host.clientTop,
        width,
        height,
        unit,
        cx: width / 2,
        cy: height / 2,
        hx,
        hy,
        radius,
        bodyX: 0,
        bevel: Math.min(50.4 + 11.6 * pc, (radius / unit) * 1.2),
        shadow: panel ? 0 : 0.12 * (0.55 + 0.45 * pc),
        shadowSoftness: 34 * (0.6 + 0.4 * pc),
        shadowOffset: 22 * (0.5 + 0.5 * pc),
        strength: 1,
        color,
        surface,
        edgeClear: 0.2,
        cursorLight: true,
        pointerLight: true,
        screenX: box.left + w / 2,
        screenY: box.top + h / 2,
        reflection: { height: size, live: true, paint },
        refraction: {
          paint: (ctx) => paint(ctx),
          refract: 44 - 7 * pc,
          magnify: 0,
          dispersion: 0.12,
          blurCenter: 0.35,
          blurEdge: 2.2,
          frost: clock ? (dark ? 0.46 : 0.31) : frostedPanel ? 0.64 : dark ? 0.42 : 0.3,
          blur: frostedPanel ? 12 : 0,
        },
      }
    },
    drawn() {
      if (!host.hasAttribute('data-lens')) host.setAttribute('data-lens', '')
    },
    lost() {
      host.removeAttribute('data-lens')
    },
  }
  host.append(canvas)
  engine.add(view)
  return {
    refresh(visible = host.getClientRects().length > 0) {
      if (visible && canvas.parentNode !== host) {
        host.removeAttribute('data-lens')
        host.append(canvas)
      }
      view.visible = visible
      if (visible) view.dirty = view.repaint = true
      else down = hover = false
    },
    dispose() {
      events.abort()
      engine.remove(view)
      canvas.remove()
      view.lost()
    },
  }
}

// Search rows and cards are replaced as the query changes. Keep their event
// listeners scoped to each lens and draw only the part of the list in view.
function bindSearchGlass(engine: GlassEngine, picture: HTMLCanvasElement) {
  const results = document.getElementById('search-results')!
  const views = new Map<HTMLElement, ReturnType<typeof mount>>()
  return {
    refresh() {
      const clip = results.getBoundingClientRect()
      for (const [host, view] of views) {
        if (!clip.height || !results.contains(host)) {
          view.dispose()
          views.delete(host)
        }
      }
      if (!clip.height) return
      const hosts = results.querySelectorAll<HTMLElement>(
        '#suggestions button, #suggestions span, #zhiyi article, #zhiyi button',
      )
      for (const host of hosts) {
        const rect = host.getBoundingClientRect()
        const visible = rect.height > 0 && rect.top < clip.bottom && rect.bottom > clip.top
        if (visible && !views.has(host)) views.set(host, mount(engine, host, picture))
        views.get(host)?.refresh(visible)
      }
    },
    dispose() {
      views.forEach((view) => view.dispose())
      views.clear()
    },
  }
}

export function createGlass(scene: HTMLCanvasElement) {
  let session: ReturnType<typeof start> | undefined
  function start(engine: GlassEngine) {
    const ui = document.getElementById('ui')!
    const picture = document.createElement('canvas')
    const ctx = picture.getContext('2d', { alpha: false })!
    const views = ids.map((id) => mount(engine, document.getElementById(id)!, picture))
    views.push(mount(engine, ui.querySelector<HTMLElement>('#searchbar > button')!, picture))
    const search = bindSearchGlass(engine, picture)
    const controls = bindGlassControls(engine, ui, picture)
    document.documentElement.dataset.refraction = 'on'
    let last = -Infinity
    return {
      capture(quality: Quality) {
        if (ui.hidden) return
        const now = performance.now()
        if (now - last < (studio.pace === 2 ? 125 : quality === 'high' || quality === 'fine' ? 30 : 60))
          return
        last = now
        // Copy before the WebGL drawing buffer is discarded. All lenses share this frame.
        const ratio = Math.min(1, innerWidth / scene.width)
        const w = Math.round(scene.width * ratio),
          h = Math.round(scene.height * ratio)
        if (picture.width !== w || picture.height !== h) {
          picture.width = w
          picture.height = h
        }
        ctx.drawImage(scene, 0, 0, w, h)
        views.forEach((v) => v.refresh())
        search.refresh()
        controls.refresh()
        engine.wake()
      },
      dispose() {
        search.dispose()
        controls.dispose()
        views.forEach((v) => v.dispose())
        delete document.documentElement.dataset.refraction
      },
    }
  }
  return (quality: Quality) => {
    if (document.documentElement.dataset.uiStyle !== 'liquid' || quality === 'smooth') {
      session?.dispose()
      session = undefined
      return
    }
    const engine = getGlassEngine()
    if (!engine) {
      session?.dispose()
      session = undefined
      return
    }
    session ??= start(engine)
    session.capture(quality)
  }
}
