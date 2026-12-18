import type { Point } from './world/base'
import { coast, islandLanes, coastX } from './world/terrain'
import { islandLayout } from './world/layout'
export type Decoration = [number, number, number]
const types = ['松树', '花丛', '路灯', '水晶', '长椅', '移除']
export function editor(
  host: HTMLElement,
  id: number,
  layout: { axis: number; road: number; objects: Decoration[] },
  save: () => void,
) {
  const box = document.createElement('details')
  box.innerHTML =
    '<summary>布置小岛</summary><div class="line"><select aria-label="摆件"></select><button type="button">撤销</button><button type="button">应用并刷新</button></div><canvas width="560" height="380" aria-label="小岛平面布局图"></canvas><small>点选空地放置，选择移除后点击已有摆件。最多 40 件。</small>'
  host.prepend(box)
  const select = box.querySelector('select')!,
    canvas = box.querySelector('canvas')!,
    ctx = canvas.getContext('2d')!
  types.forEach((t) => select.add(new Option(t)))
  const colors = ['#246848', '#d56077', '#ed9c27', '#865fda', '#985432']
  const history: Decoration[][] = []
  const items = layout.objects
  function draw() {
    if (!ctx) {
      box.hidden = true
      return
    }
    const shape = islandLayout(id, layout.axis, layout.road)
    ctx.setTransform(28, 0, 0, 28, 280, 190)
    ctx.fillStyle = '#92dada'
    ctx.fillRect(-10, -7, 20, 14)
    ctx.fillStyle = '#bed792'
    ctx.beginPath()
    for (let i = 0; i < 160; i++) {
      const [x, z] = coast((Math.PI * i) / 80)
      ctx.lineTo(coastX(x, z, id, shape), z)
    }
    ctx.fill()
    ctx.strokeStyle = '#f5dfa7'
    for (const [w, pts] of islandLanes(shape)) {
      ctx.beginPath()
      ctx.lineWidth = w
      for (const p of pts) ctx.lineTo(...shape.route(p))
      ctx.stroke()
    }
    ctx.fillStyle = '#897565'
    for (const [x, z] of [
      [-3.35, -2.62],
      [2.1, -3.18],
      [4.72, 0.42],
    ])
      ctx.fillRect(x - 1, z - 1, 2, 2)
    for (const [x, z, k] of items) {
      ctx.fillStyle = colors[k]
      ctx.beginPath()
      ctx.arc(x, z, 0.29, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect(),
      pt: Point = [
        ((e.clientX - rect.left) / rect.width) * 20 - 10,
        (((e.clientY - rect.top) / rect.height) * 380) / 28 - 190 / 28,
      ]
    const idx = items.findIndex(([x, y]) => Math.hypot(pt[0] - x, pt[1] - y) < 0.6)
    if (select.selectedIndex === 5 && idx < 0) return
    if (
      select.selectedIndex !== 5 &&
      (idx >= 0 || items.length >= 40 || Math.hypot(pt[0] / 8.52, pt[1] / 5.85) > 0.83)
    )
      return
    history.push(items.slice())
    if (select.selectedIndex === 5) items.splice(idx, 1)
    else items.push([...pt, select.selectedIndex])
    save()
    draw()
  }
  const [undo, apply] = box.querySelectorAll('button')
  undo.onclick = () => {
    const last = history.pop()
    if (last) {
      items.splice(0, items.length, ...last)
      save()
      draw()
    }
  }
  apply.onclick = () => location.reload()
  box.ontoggle = draw
  draw()
}
