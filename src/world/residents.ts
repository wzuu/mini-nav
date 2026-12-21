import type { Layout } from './layout'
import { Toss } from './toss'
import * as T from 'three'
import { createPerson } from './person'
import type { Resident, Area } from '../bookmarks'
import { dock, ground } from './terrain'
import { v, clamp, smooth, type Point } from './base'

function pier(z: number): Point {
  return [dock.x + Math.sin(dock.rot) * z, dock.z + Math.cos(dock.rot) * z]
}
const paths: Record<Area, Point[][]> = {
  field: [
    [
      [-6.57, 0.35],
      [-5.48, 0.01],
      [-4.01, -0.44],
    ],
    [
      [-4.39, 3.54],
      [-3.61, 3.63],
      [-2.8, 3.44],
      [-1.63, 3.04],
    ],
    [
      [-1.11, 0.22],
      [-0.96, 1.31],
      [-0.88, 2.1],
      [-0.52, 2.78],
    ],
  ],
  mill: [
    [
      [-3.52, -0.65],
      [-2.78, -0.9],
      [-1.91, -0.69],
      [-1.35, -0.38],
    ],
    [
      [-0.57, -0.56],
      [0.28, -0.7],
      [0.81, -0.96],
      [1.35, -1.47],
    ],
  ],
  bakery: [
    [
      [1.63, -0.44],
      [1.78, 0.44],
      [1.87, 1.23],
      [2.94, 1.43],
    ],
    [
      [1.71, 3.82],
      [2.6, 3.39],
      [3.58, 3.27],
      [4.12, 2.81],
    ],
    [
      [-0.18, 1.88],
      [0.67, 1.94],
      [1.34, 1.64],
    ],
  ],
  dock: [
    [pier(0.69), pier(2.42), pier(3.77)],
    [[-0.16, 3.12], [0.34, 3.96], [0.41, 4.81], pier(0.18)],
  ],
}
const createTracks = (layout: Layout) =>
  Object.fromEntries(
    Object.entries({ ...paths, field: [...paths.field, layout.trail] }).map(([name, group]) => [
      name,
      group.map(
        (points) =>
          new T.SplineCurve(
            (name === 'dock' ? points : points.map(layout.route)).map(([x, z]) => new T.Vector2(x, z)),
          ),
      ),
    ]),
  ) as Record<Area, T.SplineCurve[]>

function foot(x: number, z: number, layout?: Layout) {
  const d = (x - dock.x) * Math.sin(dock.rot) + (z - dock.z) * Math.cos(dock.rot)
  return d > -0.18 && Math.abs((x - dock.x) * Math.cos(dock.rot) - (z - dock.z) * Math.sin(dock.rot)) < 0.75
    ? dock.y
    : ground(x, z, layout) + 0.012
}
function dispose(root: T.Object3D) {
  root.removeFromParent()
  const materials = new Set<T.Material>()
  root.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose()
      materials.add(o.material)
    }
  })
  materials.forEach((m) => m.dispose())
}
function walker(
  data: Resident,
  curve: T.SplineCurve,
  progress: number,
  index: number,
  landing: boolean,
  simple: boolean,
) {
  const { root, animate } = createPerson(data, simple)
  const curr = new T.Vector2(),
    next = new T.Vector2()
  const direction = index % 3 ? 1 : -1
  curve.getPointAt(progress, curr)
  const shadowGeometry = new T.CircleGeometry(0.33, 24).rotateX(-Math.PI * 0.5)
  const shadow = new T.Mesh(
    shadowGeometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 vUv;void main(){gl_FragColor=vec4(.155,.058,.013,.48*(1.-smoothstep(.0,.51,length(vUv-.5))));}`,
    }),
  )
  const pos = v(curr.x, foot(curr.x, curr.y), curr.y)
  const wrapper = new T.Group()
  wrapper.add(shadow, root)
  wrapper.position.copy(pos)
  root.rotation.y = (index % 2 ? 1 : -1) * 0.52
  const w = {
    data,
    simple,
    poseAt: 0,
    casters: [] as T.Mesh[],
    casts: true,
    wrapper,
    root,
    animate,
    curve,
    origin: progress,
    progress,
    direction,
    dist: curve.getLength(),
    toss: undefined as Toss | undefined,
    placed: false,
    walk: 0,
    turn: 0,
    timer: landing ? 2.45 : index % 3 === 0 ? 0.1 : 1 + index * 0.24,
    walking: false,
    curr,
    next,
    age: landing ? 0 : 100,
    scale: 1,
    look: index % 2 === 0 ? 0.57 : -0.32,
    speed: 0.37 + 0.116 * Math.random(),
    shadow,
    screen: v(0, 0, 0),
  }
  return w
}
type Walker = ReturnType<typeof walker>
export function createResidents(
  scene: T.Group,
  layout: Layout,
  camera: T.OrthographicCamera,
  prepareShadows: (root: T.Object3D) => void,
) {
  const tracks = createTracks(layout)
  const floor = (x: number, z: number) => foot(x, z, layout)
  const all = new Map<string, Walker>()
  const home = new T.Vector2()
  const pivot = new T.Vector3()
  function grab(id: string, x: number, y: number, now: number) {
    const p = all.get(id)
    if (!p) return
    const toss = new Toss(x, y, now)
    p.toss = toss
    p.root.traverse((part) => {
      if (part instanceof T.Mesh) part.castShadow = false
    })
    return toss
  }
  function land(p: Walker) {
    p.toss = undefined
    p.root.position.set(0, 0, 0)
    p.root.rotation.z = 0
    p.root.traverse((part) => {
      if (part instanceof T.Mesh) part.castShadow = true
    })
    p.shadow.visible = true
  }
  let active = '',
    unit = 1,
    selected = '',
    quiet = false
  const ring = new T.Mesh(
    new T.RingGeometry(0.391, 0.43, 48).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0xffffcf,
      transparent: true,
      side: T.DoubleSide,
      depthTest: false,
      opacity: 0.95,
    }),
  )
  ring.renderOrder = 10
  scene.add(ring)
  function sync(data: Resident[], added = '') {
    const simple = data.length > 30
    const lookup = new Map(data.map((d) => [d.id, d]))
    for (const [id, p] of all) {
      if (simple !== p.simple || JSON.stringify(lookup.get(id)) !== JSON.stringify(p.data)) {
        dispose(p.wrapper)
        all.delete(id)
      }
    }
    for (const [i, p] of data.entries()) {
      if (all.has(p.id)) continue
      const group = tracks[p.area]
      const order = data.slice(0, i).filter((d) => d.area === p.area).length
      let curve = group[order % group.length]
      let progress = [0.3, 0.32, 0.53, 0.44, 0.73, 0.85, 0.66, 0.42, 0.699, 0.54][i] ?? 0.36
      if (p.id === added || order >= group.length) {
        // Pick the least crowded point in the requested neighborhood.
        let best = -1
        for (const lane of group)
          for (let k = 0; k < 11; k++) {
            const t = 0.03 + 0.094 * k,
              pt = lane.getPointAt(t)
            let distance = Infinity
            for (const other of all.values()) distance = Math.min(distance, other.curr.distanceTo(pt))
            if (distance > best) {
              best = distance
              curve = lane
              progress = t
            }
          }
      }
      if (p.pin) {
        curve = new T.SplineCurve([new T.Vector2(...p.pin), new T.Vector2(p.pin[0] + 0.0001, p.pin[1])])
        progress = 0
      }
      const person = walker(p, curve, progress, i, p.id === added, simple)
      all.set(p.id, person)
      prepareShadows(person.wrapper)
      scene.add(person.wrapper)
    }
  }
  const tossed: T.Object3D[] = []
  const grid = new Map<number, Walker[]>()
  const cell = (pt: T.Vector2) => Math.floor(pt.x / 1.6) + 32 * Math.floor(pt.y / 1.6)
  function nearby(p: Walker) {
    if (all.size < 20) return all.values()
    const result: Walker[] = []
    const key = cell(p.curr)
    for (let y = -1; y <= 1; y++)
      for (let x = -1; x <= 1; x++) {
        const group = grid.get(key + y * 32 + x)
        if (group) result.push(...group)
      }
    return result
  }
  function update(time: number, dt: number, economy: boolean) {
    tossed.length = 0
    if (all.size >= 20) {
      grid.forEach((g) => (g.length = 0))
      for (const p of all.values()) {
        const key = cell(p.curr)
        if (!grid.has(key)) grid.set(key, [])
        grid.get(key)!.push(p)
      }
    }
    unit = (innerHeight * camera.zoom) / (camera.top - camera.bottom)
    ring.visible = false
    for (const p of all.values()) {
      const { wrapper, root, curve, curr, next, data } = p
      const hovering = data.id === active || data.id === selected
      p.age += dt
      let move = false
      if (!hovering && !p.toss && data.mode !== 'fixed' && !data.pin) {
        p.timer -= dt
        if (p.timer <= 0) {
          p.walking = !p.walking
          p.timer = p.walking ? 1.9 + Math.random() * 3.8 : 1.55 + Math.random() * 3.3
          if (!p.walking) p.look = (Math.random() - 0.5) * 1.62
        }
        if (p.walking) {
          const u = clamp(p.progress + (p.speed * p.direction * dt) / p.dist)
          curve.getPointAt(u, next)
          let blocking = false
          for (const w of nearby(p)) {
            if (w === p) continue
            const distance = w.curr.distanceToSquared(next)
            if (distance < 0.67 ** 2 && distance < w.curr.distanceToSquared(curr)) {
              blocking = true
              break
            }
          }
          if (blocking || (data.mode === 'local' && Math.abs(u - p.origin) > 0.16) || u === 0 || u === 1) {
            p.direction *= -1
            p.walking = false
            p.timer = 0.8 + Math.random() * 2
          } else {
            p.turn = Math.atan2(next.x - curr.x, next.y - curr.y)
            p.progress = u
            curr.copy(next)
            move = true
          }
        }
      }
      const face =
        hovering || p.toss ? Math.atan2(camera.position.x, camera.position.z) : move ? p.turn : p.look
      root.rotation.y +=
        Math.atan2(Math.sin(face - root.rotation.y), Math.cos(face - root.rotation.y)) *
        (1 - Math.exp(-7 * dt))
      p.walk = T.MathUtils.damp(p.walk, +move, 11, dt)
      if (move || !p.placed) {
        p.placed = true
        const x = curr.x,
          z = curr.y
        wrapper.position.set(x, floor(x, z), z)
        p.shadow.rotation.z = Math.atan((floor(x + 0.06, z) - floor(x - 0.06, z)) / 0.12)
        p.shadow.rotation.x = -Math.atan((floor(x, z + 0.06) - floor(x, z - 0.06)) / 0.12)
        p.shadow.position.y = 0.024
      }
      const landing = 1 - smooth(0.03, 0.46, p.age)
      root.position.y = landing * 0.84 + 0.085 * Math.sin(Math.PI * smooth(0.46, 0.79, p.age))
      p.scale = T.MathUtils.damp(p.scale, p.toss ? 1 + 0.42 * p.toss.lift : hovering ? 1.16 : 1, 12, dt)
      root.scale.setScalar(p.scale * (1 - 0.18 * landing))
      if (!p.toss && !quiet && (hovering || (!active && p.age < 1.6))) {
        ring.visible = true
        ring.position.copy(wrapper.position)
        ring.position.y += 0.031
        ring.scale.setScalar(hovering ? 1 + 0.055 * Math.sin(time * 5) : 1 + smooth(0.45, 1.6, p.age))
        ring.material.opacity = hovering ? 0.96 : 1 - smooth(0.65, 1.6, p.age)
      }
      p.screen.copy(wrapper.position).add(scene.position)
      p.screen.y += 0.56 * p.scale + root.position.y
      p.screen.project(camera)
      p.screen.x = ((p.screen.x + 1) * innerWidth) / 2
      p.screen.y = ((1 - p.screen.y) * innerHeight) / 2
      const toss = p.toss
      if (toss) {
        home.set(p.screen.x, p.screen.y)
        if (toss.step(dt, unit, home)) land(p)
        else {
          tossed.push(root)
          const { lift, roll, squash } = toss
          p.shadow.visible = lift < 0.08
          root.rotation.z = roll
          root.scale.y *= 1 - 0.14 * squash
          root.scale.x *= 1 + 0.07 * squash
          // Keep the pivot at chest height and in front of island occluders.
          pivot.set(0, 0.56 * p.scale, 0).applyQuaternion(root.quaternion)
          const front = (2 * (34 - camera.near)) / (camera.far - camera.near) - 1
          root.position
            .set(
              (2 * home.x) / innerWidth - 1,
              1 - (2 * home.y) / innerHeight,
              T.MathUtils.lerp(p.screen.z, front, lift),
            )
            .unproject(camera)
            .sub(scene.position)
            .sub(wrapper.position)
            .sub(pivot)
          p.screen.set(home.x, home.y + unit * 0.07 * squash, p.screen.z)
        }
      }
      if (p.casts === economy) {
        p.casts = !economy
        if (!p.casters.length)
          root.traverse((o) => {
            if (o instanceof T.Mesh && o.castShadow) p.casters.push(o)
          })
        for (const mesh of p.casters) mesh.castShadow = p.casts
      }
      const margin = unit * 2
      const onScreen =
        toss ||
        (p.screen.x > -margin &&
          p.screen.y > -margin &&
          p.screen.x < innerWidth + margin &&
          p.screen.y < innerHeight + margin)
      wrapper.visible = Boolean(onScreen)
      if (!onScreen || (!hovering && !toss && time < p.poseAt)) continue
      p.poseAt = time + (toss || hovering ? 0 : economy || unit < 35 ? 1 / 20 : all.size > 30 ? 1 / 30 : 0)
      const greet =
        hovering ||
        (!move &&
          Math.sin(time * 0.7 + p.origin * 39) > 0.96 &&
          [...nearby(p)].some((w) => w !== p && w.curr.distanceToSquared(curr) < 2))
      p.animate(time, p.walk, toss?.lift, toss?.roll, toss?.squash, greet)
    }
  }
  function hit(x: number, y: number, touch = false) {
    let best = 1,
      closest: Walker | undefined
    const radius = Math.max(unit * 0.46, touch ? 23 : 16)
    for (const p of all.values()) {
      const r = radius * (p.data.id === active ? 1.17 : 1)
      const d = ((p.screen.x - x) / r) ** 2 + ((p.screen.y - y) / Math.max(r, unit * 0.68)) ** 2
      if (d < best) {
        best = d
        closest = p
      }
    }
    return closest?.data
  }
  return {
    data: () => Array.from(all.values(), (p) => p.data),
    sync,
    update,
    grab,
    tossed,
    landAll() {
      for (const p of all.values()) if (p.toss) land(p)
    },
    hit,
    hide(value: boolean) {
      quiet = value
    },
    focus(id = '') {
      active = id
    },
    select(id = '') {
      selected = id
    },
    anchor(id: string) {
      const p = all.get(id)
      return p ? { x: p.screen.x, y: p.screen.y - unit * 0.69 - 11, unit, toss: p.toss } : null
    },
  }
}
