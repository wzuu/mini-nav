import { adjacentIsland, type Quality } from '../preferences'
import { setupSunShadow } from './shadows'
import * as T from 'three'
import { batchStatic, beginIsland, sunMix, v } from './base'
import { sea } from './sea'
import { garden } from './garden'
import { buildings, dock, ground, makeGround } from './terrain'
import { createBuilding } from './buildings'
import { createHarbour } from './harbour'
import { createResidents } from './residents'
import { createLens } from './lens'
import { weather, chimneySmoke } from './weather'
import { destination } from './destinations'
import { shadeSpots } from './terrain'
import { readPeople } from '../bookmarks'
import { studio } from '../studio'
import { islandLayout } from './layout'
import { wildlife, decorations } from './wildlife'
import type { Area } from '../bookmarks'

import { skies, skyIds, type Theme } from '../skies'
export type { Theme }
export type Period = 'day' | 'dawn' | 'dusk' | 'night'
let cachedBuilding: Awaited<ReturnType<typeof import('./models').decodeModels>>
export async function prepareModels() {
  try {
    cachedBuilding = await (await import('./models')).decodeModels()
  } catch {
    // Offline policies may block WebAssembly. Keep the procedural path available.
  }
}

export function createWorld(canvas: HTMLCanvasElement, initial: number, initialQuality: Quality) {
  // The lens already resolves MSAA. A second multisampled canvas only adds bandwidth.
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-12, 12, 7, -7, 0.5, 110)
  const sun = new T.DirectionalLight('#ffefd9', 2.45)
  const sky = new T.HemisphereLight('#fff9ef', '#ffe3cc', 1.62)
  const bounce = new T.DirectionalLight('#ffefd3', 0.48)
  bounce.position.set(1, 1, -1.3)
  sun.position.set(-8, 13, 6)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 11, bottom: -11, near: 0.1, far: 44 })
  const profiles = {
    fine: { scale: 1.15, shadows: 3072, interval: 0.05 },
    high: { scale: 1, shadows: 2048, interval: 0.064 },
    balanced: { scale: 0.85, shadows: 1024, interval: 0.1 },
    smooth: { scale: 0.65, shadows: 512, interval: 0.16 },
  }
  let quality = initialQuality
  sun.shadow.mapSize.set(profiles[quality].shadows, profiles[quality].shadows)
  sun.shadow.bias = -0.00032
  sun.shadow.normalBias = 0.023
  sun.shadow.radius = 3
  scene.add(sun, sky, bounce)
  const seaPlane = sea()
  scene.add(seaPlane)
  let quiet = false
  const render = createLens(renderer, camera)
  const atmosphere = weather(scene)
  const prepareShadows = setupSunShadow(sun)
  prepareShadows(scene)
  function build(id: number) {
    beginIsland(quality === 'fine')
    const config = studio.layouts[id]
    const layout = islandLayout(id, config.axis, config.road)
    shadeSpots.length = 0
    const root = new T.Group()
    const chimneys: T.Vector3[] = []
    const pier = createHarbour()
    pier.root.position.set(dock.x, 0, dock.z)
    pier.root.rotation.y = dock.rot
    root.add(pier.root)
    const lod: T.BufferGeometry[] = []
    const animations: ((t: number, s: number) => void)[] = [pier.update]
    if (id === 0) {
      root.add(garden())
      for (const { kind, x, z, rot } of buildings) {
        const useCache = quality !== 'fine' && cachedBuilding
        const model = useCache ? useCache(kind) : createBuilding(kind)
        if (!useCache) batchStatic(model.root)
        model.root.traverse((o) => {
          if (o instanceof T.Mesh && o.geometry.userData.ranges) {
            lod.push(o.geometry)
          }
        })
        model.root.position.set(x, ground(x, z) - 0.028, z)
        model.root.rotation.y = rot
        root.add(model.root)
        model.root.updateMatrixWorld(true)
        for (const c of model.chimneys) chimneys.push(c.clone().applyMatrix4(model.root.matrixWorld))
        animations.push(model.update)
      }
    } else {
      const other = destination(id, layout)
      root.add(other.group)
      chimneys.push(...other.chimneys)
      animations.push(other.update)
    }
    if (chimneys.length) root.add(chimneySmoke(chimneys))
    root.add(makeGround(id, layout))
    animations.push(wildlife(root, id, layout))
    const props = decorations(id, layout)
    if (props) root.add(props)
    root.visible = false
    // Keep moving geometry out of cached directional shadows.
    const moving: T.Mesh[] = []
    function collect(o: T.Object3D, dynamic = false) {
      const live = dynamic || Boolean(o.userData.dynamic)
      if (live && o instanceof T.Mesh && o.castShadow && !o.material.transparent) moving.push(o)
      for (const child of o.children) collect(child, live)
    }
    collect(root)
    prepareShadows(root)
    const people = createResidents(root, layout, camera, prepareShadows)
    people.hide(quiet)
    return {
      layout,
      root,
      people,
      boat: pier.boat,
      lodCount: lod.length,
      id,
      update(t: number, s: number) {
        for (const part of moving) part.castShadow = quality !== 'smooth' && scale > 0.8
        const density = (renderer.domElement.height * camera.zoom) / (camera.top - camera.bottom)
        const level = density < 30 ? 2 : density < 62 ? 1 : 0
        for (const g of lod) {
          const range = g.userData.ranges[level]
          g.setDrawRange(range.start, range.count)
        }
        for (const f of animations) f(t, s)
      },
    }
  }
  // Keep the most recently visited islands. Both ends of a crossing stay resident.
  const cache = new Map<number, ReturnType<typeof build>>()
  function get(id: number) {
    if (!cache.has(id)) cache.set(id, build(id))
    const part = cache.get(id)!
    cache.delete(id)
    cache.set(id, part)
    return part
  }
  let active = get(initial),
    other = active,
    progress = 0,
    sign = 1,
    goal = 0,
    held = false,
    elapsed = 0,
    origin = 0
  scene.add(active.root)
  const water = seaPlane.material.uniforms
  const tones = [
    [1, 1, 1],
    [1.33, 0.96, 1.05],
    [0.79, 1.08, 0.96],
    [1.19, 0.942, 1.069],
    [0.97, 1, 0.91],
    [1.4, 0.797, 1.14],
    [0.4, 0.32, 0.88],
    [0.72, 1, 0.76],
    [1.25, 0.78, 0.6],
    [1.5, 1.23, 1.12],
    [0.5, 0.8, 0.62],
    [0.16, 0.11, 0.32],
    [0.26, 0.62, 1.13],
  ].map((c) => new T.Vector3().fromArray(c))
  const raycaster = new T.Raycaster()
  function boatAt(x: number, y: number) {
    if (other !== active) return false
    raycaster.setFromCamera(new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera)
    return raycaster.intersectObject(active.boat, true).length !== 0
  }
  function prune(clear = false) {
    const cap = quality === 'smooth' || studio.pace === 2 ? 2 : quality === 'balanced' ? 3 : 4
    for (const [id, part] of cache) {
      if (!clear && cache.size <= cap) return
      if (!clear && (part === active || part === other)) continue
      part.root.traverse((o) => {
        if (!(o instanceof T.Mesh || o instanceof T.Line || o instanceof T.Points)) return
        if (o instanceof T.InstancedMesh) o.dispose()
        o.geometry.dispose()
        for (const mat of [o.material].flat()) {
          mat.map?.dispose()
          mat.dispose()
        }
      })
      cache.delete(id)
    }
  }
  // Preload only one enabled neighbour and leave the other LRU slots to actual visits.
  let preload = 0
  function warm() {
    clearTimeout(preload)
    preload = window.setTimeout(() => {
      if (document.hidden || active !== other || studio.pace === 2 || !window.requestIdleCallback) return
      window.requestIdleCallback((deadline) => {
        if (deadline.timeRemaining() < 12 || active !== other || document.hidden) return
        const id = adjacentIsland(active.id, 1)
        if (!cache.has(id) && id !== undefined) {
          get(id)
          prune()
        }
      })
    }, 3500)
  }
  warm()
  function finish() {
    warm()
    renderer.shadowMap.needsUpdate = true
    active.root.visible = other.root.visible = false
    scene.remove(goal === 1 ? active.root : other.root)
    if (goal === 1) active = other
    other = active
    prune()
    progress = goal = 0
    held = false
  }
  function slide(id: number, direction: number, fraction?: number) {
    if (!held && goal === 1 && other.id !== id) finish()
    if (other.id !== id) {
      // Hidden children still participate in Three's matrix traversal.
      if (other !== active) scene.remove(other.root)
      active.people.landAll()
      other = get(id)
      prune()
      if (other !== active) scene.add(other.root)
      other.people.sync(readPeople(id))
      progress = 0
    }
    sign = direction
    held = fraction !== undefined
    if (held) progress = fraction!
    goal = held || active === other ? 0 : 1
    climate()
    elapsed = 0
    origin = progress
  }
  function sail(time: number, dt: number, snow: number, yaw: number) {
    if (!held && other !== active) {
      elapsed += dt
      const t = Math.min(1, elapsed / (0.19 + 0.44 * Math.abs(goal - origin)))
      progress = origin + (goal - origin) * t * t * (3 - 2 * t)
      if (Math.abs(progress - goal) < 0.003) finish()
    }
    const distance = Math.max(22.8, ((camera.right - camera.left) / camera.zoom) * 0.62 + 10.2) * sign
    function position(part: typeof active, d: number) {
      part.root.visible = true
      part.root.position.set(Math.cos(yaw) * d, 0, -Math.sin(yaw) * d)
      part.update(time, snow)
    }
    position(active, -distance * progress)
    if (other !== active) position(other, distance * (1 - progress))
    water.first.value.set(active.root.position.x, active.root.position.z)
    water.second.value.set(other.root.position.x, other.root.position.z)
    water.shapeA.value.fromArray(active.layout.shape)
    water.shapeB.value.fromArray(other.layout.shape)
    water.water.value.copy(tones[active.id]).lerp(tones[other.id], progress)
    const sea = studio.layouts[goal === 1 ? other.id : active.id].sea
    if (sea)
      water.water.value.set(
        Number.parseInt(sea.slice(1, 3), 16) / 128,
        Number.parseInt(sea.slice(3, 5), 16) / 223,
        Number.parseInt(sea.slice(5), 16) / 228,
      )
    if (active !== other) renderer.shadowMap.needsUpdate = true
  }
  let period: Period = 'day'
  let theme: Theme = 'autumn'
  function climateTargets() {
    return {
      night: +(period === 'night'),
      dawn: +(period === 'dawn'),
      ...skies[theme].effects,
    }
  }
  let globalTheme = theme as Theme,
    globalPeriod = period as Period
  function climate() {
    const cfg = studio.layouts[goal === 1 ? other.id : active.id]
    theme = skyIds[cfg.sky - 1] ?? globalTheme
    period = ([globalPeriod, 'dawn', 'day', 'dusk', 'night'] as Period[])[cfg.period]
    document.getElementById('ui')!.dataset.period = period
    targets = climateTargets()
  }
  let targets = climateTargets()
  window.addEventListener('studio', () => {
    climate()
    prune()
    warm()
  })
  const channels = Object.keys(targets) as (keyof typeof targets)[]
  const view = { yaw: 0, pitch: 0.595, zoom: 1 }
  const shot = {
    enabled: false,
    x: 0,
    z: 0,
    yaw: 0,
    pitch: 0.595,
    zoom: 1,
    speed: 1,
    orbit: false,
    copy: undefined as (() => void) | undefined,
  }
  const target = v(0, 0, 0)
  const look = v(0, 0.92, 0)
  let basePitch = 0.595,
    baseZoom = 1
  let scale = 1,
    slow = 0,
    fast = 0,
    lastResize = 0
  // Only tune against consecutive active frames. Idle limits and hidden tabs aren't GPU stalls.
  function tune(now: number, delta: number) {
    if (delta > 5000 || now - lastResize < 1200) return
    slow = delta > 22 ? slow + 1 : 0
    fast = delta < 18 ? fast + 1 : 0
    const floor = quality === 'smooth' ? 0.8 : quality === 'fine' ? 0.9 : 0.6
    const next = slow >= 6 ? Math.max(floor, scale - 0.1) : fast >= 150 ? Math.min(1, scale + 0.1) : scale
    if (next !== scale) {
      scale = Math.round(next * 10) / 10
      lastResize = now
      slow = fast = 0
      resize()
    }
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight
    const portrait = w / h < 0.95
    const leftControls = h <= 760 && w / h >= 1.25
    const width = Math.max(portrait ? 21.54 : 22.9, (15.77 * w) / h),
      height = (width * h) / w
    basePitch = portrait ? 0.76 : 0.595
    look.y = portrait
      ? 0.43
      : leftControls || w / h < 1.38
        ? 0.92
        : Math.min(0.84, Math.max(0.26, 1.97 - 1325 / h))
    camera.left = -width / 2
    camera.right = width / 2
    camera.top = height / 2
    camera.bottom = -height / 2
    camera.updateProjectionMatrix()
    const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(2800000 / (w * h)))
    renderer.setDrawingBufferSize(w, h, ratio * profiles[quality].scale * scale)
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
  }
  window.addEventListener('resize', resize)
  resize()
  const snowSun = new T.Color('#fff9f9')
  const duskSun = new T.Color('#ff9f51')
  const snowSky = new T.Color('#d5e7ff')
  const duskSky = new T.Color('#ffd3db')
  const dawnSun = new T.Color('#ffb87d')
  const nightSun = new T.Color('#7caaff')
  const cloudSky = new T.Color('#accde8')
  const nightSky = new T.Color('#7898df')
  const direction = new T.Vector3()
  let time = 0,
    prev = performance.now(),
    nextShadow = 0
  let last = performance.now(),
    anim = 0,
    frames = 0,
    sample = last
  let stats: HTMLElement | null = null
  for (const event of ['pointermove', 'pointerdown', 'wheel', 'keydown', 'visibilitychange', 'studio'])
    window.addEventListener(event, () => (last = performance.now()), { passive: true })
  let consecutive = false,
    submitted = 0,
    calls = 0,
    triangles = 0
  const bakedSun = new T.Vector3(Infinity, Infinity, Infinity)
  let bakedSnow = -1,
    lastEconomy = false
  renderer.info.autoReset = false
  function frame(now: number, force = false) {
    if (document.hidden) return
    const fps =
      shot.enabled || other !== active || now - last < 1500 || studio.pace === 1
        ? 60
        : studio.pace === 2
          ? 8
          : now - last > 15000
            ? 15
            : 30
    if (!force && now - prev < 1000 / fps - 1) return
    const started = performance.now()
    const interactive = fps === 60 && !force && active === other
    if (interactive && consecutive) tune(now, now - prev)
    else slow = fast = 0
    consecutive = interactive
    renderer.info.reset()
    const elapsed = Math.max(0, Math.min(0.16, (now - prev) / 1000))
    const dt = elapsed * shot.speed
    if (!studio.animate || shot.copy) anim += dt
    if (shot.orbit) shot.yaw += dt * 0.09
    prev = now
    time += dt
    const { snow, evening } = sunMix
    sunMix.time.value = anim
    evening.value = T.MathUtils.damp(evening.value, Number(period === 'dusk'), 3.5, dt)
    const s = snow.value,
      e = evening.value
    sun.color.set('#fff0d8').lerp(snowSun, s).lerp(duskSun, e)
    sky.color.set('#e5f1ff').lerp(snowSky, s).lerp(duskSky, e)
    sky.intensity = 1.46 - e * 0.42 + s * 0.38
    sun.intensity = 2.78 + e * 1.6 - s * 0.86
    sun.position.set(-10, 11 - 5.5 * e, 4 - 13 * e)
    bounce.intensity = 0.48 + 0.34 * e

    for (const key of channels) {
      const u = sunMix[key]
      const intensity =
        key === 'rain' && theme === 'showers'
          ? targets.rain * (0.65 + 0.35 * Math.sin(anim * 0.85))
          : targets[key]
      u.value = T.MathUtils.damp(u.value, intensity, 3, dt)
    }
    const n = sunMix.night.value,
      d = sunMix.dawn.value,
      c = sunMix.overcast.value
    sun.intensity *= (1 - 0.81 * c) * (1 - 0.54 * n)
    sun.color.lerp(dawnSun, d).lerp(nightSun, n)
    sky.color.lerp(cloudSky, c).lerp(nightSky, n)
    sky.intensity *= 1 - 0.08 * n
    sun.position.x += 20 * d
    sun.position.y -= 4 * d
    bounce.intensity *= 1 - 0.85 * n
    target.copy(look)
    if (shot.enabled) target.set(shot.x, look.y, shot.z)
    const pitch = shot.enabled ? shot.pitch : view.pitch - 0.595 + basePitch,
      yaw = shot.enabled ? shot.yaw : view.yaw + (studio.orbit ? 0.26 * Math.sin(anim * 0.09) : 0)
    const extra = Math.max(0, pitch - basePitch)
    baseZoom = 1 - extra * 0.824
    camera.position
      .copy(target)
      .add(
        direction
          .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
          .multiplyScalar(44),
      )
    camera.lookAt(target)
    camera.zoom = shot.enabled ? shot.zoom : T.MathUtils.damp(camera.zoom, view.zoom * baseZoom, 9, dt)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    sail(anim, dt, s, yaw)
    const economy = quality === 'smooth' || scale <= 0.8
    active.people.update(time, dt, economy)
    if (other !== active) other.people.update(time, dt, economy)
    atmosphere(anim)
    // Bake the stationary sun map once in economy mode. Walkers use their contact discs.
    if (economy !== lastEconomy) {
      renderer.shadowMap.needsUpdate = true
      lastEconomy = economy
    }
    const changed = bakedSun.distanceToSquared(sun.position) > 0.003 || Math.abs(s - bakedSnow) > 0.04
    if (renderer.shadowMap.needsUpdate || (time >= nextShadow && (!economy || changed || nextShadow === 0))) {
      bakedSun.copy(sun.position)
      bakedSnow = s
      renderer.shadowMap.needsUpdate = true
      nextShadow = time + profiles[quality].interval
    }
    render(scene, quality, (goal === 1 ? other : active).people.tossed)
    shot.copy?.()
    submitted += performance.now() - started
    calls += renderer.info.render.calls
    triangles += renderer.info.render.triangles
    frames++
    stats ??= document.querySelector('#stats')
    if (stats && now - sample >= 1000) {
      if (studio.stats)
        stats.querySelector('span')!.textContent = Math.round((frames * 1000) / (now - sample)) + ' FPS'
      Object.assign(stats.dataset, {
        scale: String(scale),
        frameMs: ((now - sample) / frames).toFixed(2),
        submitMs: (submitted / frames).toFixed(2),
        calls: String(Math.round(calls / frames)),
        triangles: String(Math.round(triangles / frames)),
        models: active.lodCount ? 'packed' : 'runtime',
      })
      submitted = calls = triangles = 0
      frames = 0
      sample = now
    }
  }
  renderer.setAnimationLoop((now) => frame(now))
  return {
    scene,
    view,
    camera,
    renderer,
    shot,
    wallpaper(longEdge: number) {
      const image = document.createElement('canvas')
      const ratio = longEdge / Math.max(innerWidth, innerHeight)
      image.width = Math.round(innerWidth * ratio)
      image.height = Math.round(innerHeight * ratio)
      try {
        renderer.setDrawingBufferSize(image.width, image.height, 1)
        frame(performance.now(), true)
        image.getContext('2d')!.drawImage(canvas, 0, 0)
        return image
      } finally {
        resize()
      }
    },
    renderIsland: () => frame(performance.now(), true),
    get people() {
      return goal === 1 ? other.people : active.people
    },
    hidePeople(value: boolean) {
      quiet = value
      for (const part of cache.values()) part.people.hide(value)
    },
    slide,
    boatAt,
    buildingAt(x: number, y: number): Area | undefined {
      const unit = (innerHeight * camera.zoom) / (camera.top - camera.bottom)
      for (const [i, [u, z, h]] of [
        [-3.35, -2.62, 1.8],
        [2.1, -3.18, 1.1],
        [4.72, 0.42, 1],
        [-4.06, 1.54, 0.1],
        [0.26, 7, 0.15],
      ].entries()) {
        const p = v(u, ground(u, z, active.layout) + h, z).project(camera)
        if (
          Math.hypot((((p.x + 1) * innerWidth) / 2 - x) / unit, (((1 - p.y) * innerHeight) / 2 - y) / unit) <
          (i === 4 ? 0.75 : 1.28)
        )
          return (['mill', 'bakery', 'bakery', 'field', 'dock'] as Area[])[i]
      }
    },
    pinAt(x: number, y: number): [number, number] | undefined {
      raycaster.setFromCamera(new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera)
      const ray = raycaster.ray
      let point = ray.at((1 - ray.origin.y) / ray.direction.y, new T.Vector3())
      for (let i = 0; i < 6; i++)
        point = ray.at((ground(point.x, point.z, active.layout) - ray.origin.y) / ray.direction.y, point)
      if (Math.hypot(point.x / 8.52, point.z / 5.85) < 0.83 && !this.buildingAt(x, y))
        return [point.x, point.z]
    },
    cancelSlide() {
      if (held) {
        origin = progress
        elapsed = 0
        goal = 0
        held = false
      }
    },
    moving: () => other !== active,
    setQuality(value: Quality) {
      if (value === quality) return
      const rebuild = (value === 'fine') !== (quality === 'fine')
      quality = value
      scale = 1
      slow = fast = 0
      if (rebuild) {
        const crossing = active !== other
        const replace = (part: typeof active) => {
          scene.remove(part.root)
          const next = get(part.id)
          next.people.sync(part.people.data())
          scene.add(next.root)
          return next
        }
        prune(true)
        active = replace(active)
        other = crossing ? replace(other) : active
      } else prune()
      const size = profiles[value].shadows
      sun.shadow.mapSize.set(size, size)
      sun.shadow.map!.setSize(size, size)
      nextShadow = 0
      resize()
    },
    setTheme(t: Theme, p: Period) {
      globalPeriod = p
      globalTheme = t
      climate()
    },
  }
}
