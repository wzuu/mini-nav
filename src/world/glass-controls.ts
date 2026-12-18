import { stepSpring, type GlassEngine, type GlassView } from '../vendor/liquid-glass/engine'

const groups = '.pref-tabs, .switch, .style-picker, .select-shell, .zones, .modes'
const travel = { omega: 23, zeta: .72 }

function mountControl(engine: GlassEngine, host: HTMLElement, picture: HTMLCanvasElement) {
  const toggle = host.classList.contains('switch')
  const select = host.classList.contains('select-shell')
  const input = host.querySelector<HTMLInputElement>('input[type=checkbox]')
  const canvas = document.createElement('canvas')
  canvas.className = 'control-optics'
  canvas.setAttribute('aria-hidden', 'true')
  host.append(canvas)
  const x = { x: 0, v: 0 }, y = { x: 0, v: 0 }
  let targetX = 0, targetY = 0, width = 0, height = 0
  let previous = ''
  let wasChecked = false
  const view: GlassView = {
    canvas, ctx: canvas.getContext('2d')!, dirty: true, visible: false,
    step(dt, reduced) {
      if (!view.visible || reduced) {
        x.x = targetX
        y.x = targetY
        x.v = y.v = 0
        return false
      }
      const moveX = stepSpring(x, targetX, travel, dt)
      const moveY = stepSpring(y, targetY, travel, dt)
      return moveX || moveY
    },
    lens() {
      if (!width || !height) return null
      const bounds = host.getBoundingClientRect()
      const left = x.x, top = y.x
      const pad = toggle ? 4 : 3
      const size = height / 120
      const speed = Math.min(1, Math.abs(x.v) / (toggle ? 115 : 720))
      const cx = width / 2 + pad, cy = height / 2 + pad
      const radius = toggle ? height / 2 : Math.min(13, height / 2)
      const paint = (ctx: CanvasRenderingContext2D) => {
        // The form sits on a solid surface. Tint its local reflection so the island
        // contributes colour without competing with text or the switch position.
        const w = width + pad * 2, h = height + pad * 2
        ctx.fillStyle = '#e2f3f4'
        ctx.fillRect(0, 0, w, h)
        ctx.globalAlpha = toggle ? .12 : .21
        ctx.drawImage(picture, pad - bounds.left - left, pad - bounds.top - top, innerWidth, innerHeight)
        ctx.globalAlpha = 1
        if (toggle) {
          ctx.fillStyle = wasChecked ? '#008e83' : '#95acb6'
          ctx.beginPath()
          ctx.roundRect(pad - x.x + targetX - (wasChecked ? 19 : 3), pad - 3, 40, 24, 12)
          ctx.fill()
        }
      }
      return {
        left: left - pad, top: top - pad, width: width + 2*pad, height: height + 2*pad,
        unit: size, cx, cy, hx: width/2 + speed*2, hy: height/2 + speed*.65,
        radius, bodyX: 0, bevel: Math.min(52, radius/size*1.2),
        shadow: .11, shadowSoftness: 15, shadowOffset: 5, strength: 1,
        color: [1, 1, 1], surface: [.9, .96, .97], edgeClear: .16,
        cursorLight: true, pointerLight: true,
        screenX: bounds.left + left + width/2, screenY: bounds.top + top + height/2,
        refraction: { paint, refract: 43, magnify: .025, dispersion: .12,
          blurCenter: .35, blurEdge: 2.2, frost: toggle ? .85 - speed*.55 : select ? .48 : .29 },
      }
    },
    drawn() { host.setAttribute('data-optical', '') },
    lost() { host.removeAttribute('data-optical') },
  }
  engine.add(view)
  return {
    refresh() {
      const target = input ?? host.querySelector<HTMLElement>('select, [aria-selected=true], [aria-pressed=true], label:has(:checked)')
      if (!target || !target.getClientRects().length) {
        view.visible = false
        view.lost()
        return
      }
      const box = target.getBoundingClientRect()
      const bounds = host.getBoundingClientRect()
      wasChecked = !!input?.checked
      width = toggle ? 18 : box.width
      height = toggle ? 18 : box.height
      targetX = box.left - bounds.left - host.clientLeft + (toggle ? wasChecked ? 19 : 3 : 0)
      targetY = box.top - bounds.top - host.clientTop + (toggle ? 3 : 0)
      const key = [targetX, targetY, width, height, wasChecked].join()
      if (!view.visible) {
        x.x = targetX
        y.x = targetY
        x.v = y.v = 0
      }
      if (!view.visible || previous !== key) {
        view.dirty = view.repaint = true
        previous = key
      }
      view.visible = true
    },
    dispose() {
      engine.remove(view)
      canvas.remove()
      view.lost()
    },
  }
}

// Dialog content is replaced on navigation. Keep a single view per track, not per option.
export function bindGlassControls(engine: GlassEngine, ui: HTMLElement, picture: HTMLCanvasElement) {
  const views = new Map<HTMLElement, ReturnType<typeof mountControl>>()
  let dirty = true
  const mark = () => { dirty = true }
  const observer = new MutationObserver(mark)
  const resize = new ResizeObserver(mark)
  const panels = ui.querySelectorAll<HTMLElement>('#modal, #seasons')
  for (const panel of panels) {
    observer.observe(panel, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['hidden','open','aria-selected','aria-pressed','disabled'],
    })
    resize.observe(panel)
  }
  ui.addEventListener('change', mark, true)
  ui.addEventListener('click', mark, true)
  window.addEventListener('resize', mark)
  return {
    refresh() {
      if (!dirty) return
      dirty = false
      for (const [host, view] of views) {
        if (!host.isConnected || !host.getClientRects().length) {
          resize.unobserve(host)
          view.dispose()
          views.delete(host)
        }
      }
      for (const panel of panels) {
        if (!panel.getClientRects().length) continue
        for (const host of panel.querySelectorAll<HTMLElement>(groups)) {
          if (!host.getClientRects().length) continue
          if (!views.has(host)) {
            views.set(host, mountControl(engine, host, picture))
            resize.observe(host)
          }
          views.get(host)!.refresh()
        }
      }
    },
    dispose() {
      observer.disconnect()
      resize.disconnect()
      ui.removeEventListener('change', mark, true)
      ui.removeEventListener('click', mark, true)
      window.removeEventListener('resize', mark)
      views.forEach(view => view.dispose())
    },
  }
}
