import * as T from 'three'
import { batchStatic, sunMix, v } from './base'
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
import { contours, lastIsland } from '../islands'

export type Theme = 'autumn' | 'snow' | 'cloud' | 'mist' | 'rain' | 'storm'
export type Period = 'day' | 'dawn' | 'dusk' | 'night'
export function createWorld(canvas: HTMLCanvasElement) {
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
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.00032
  sun.shadow.normalBias = 0.023
  sun.shadow.radius = 3
  scene.add(sun, sky, bounce)
  const seaPlane = sea(),
    travellers = new T.Group()
  scene.add(seaPlane, travellers)
  const people = createResidents(travellers, camera)
  const render = createLens(renderer, camera)
  const atmosphere = weather(scene)
  function build(id: number) {
    shadeSpots.length = 0
    const root = new T.Group()
    const chimneys: T.Vector3[] = []
    const pier = createHarbour()
    pier.root.position.set(dock.x, 0, dock.z)
    pier.root.rotation.y = dock.rot
    root.add(pier.root)
    const animations: ((t: number, s: number) => void)[] = [pier.update]
    if (id === 0) {
      root.add(garden())
      for (const { kind, x, z, rot } of buildings) {
        const model = createBuilding(kind)
        batchStatic(model.root)
        model.root.position.set(x, ground(x, z) - 0.028, z)
        model.root.rotation.y = rot
        root.add(model.root)
        model.root.updateMatrixWorld(true)
        for (const c of model.chimneys) chimneys.push(c.clone().applyMatrix4(model.root.matrixWorld))
        animations.push(model.update)
      }
    } else {
      const other = destination(id)
      root.add(other.group)
      chimneys.push(...other.chimneys)
      animations.push(other.update)
    }
    if (chimneys.length) root.add(chimneySmoke(chimneys))
    root.add(makeGround(id))
    root.visible = false
    scene.add(root)
    return { root, boat: pier.boat, id, update: (t: number, s: number) => animations.forEach((f) => f(t, s)) }
  }
  // Build each destination once, on first visit. Only the two currently in view draw.
  const cache = new Map<number, ReturnType<typeof build>>()
  function get(id: number) {
    if (!cache.has(id)) cache.set(id, build(id))
    return cache.get(id)!
  }
  let active = get(lastIsland()),
    other = active,
    progress = 0,
    sign = 1,
    goal = 0,
    held = false,
    elapsed = 0,
    origin = 0
  let echo: T.Group | undefined
  const water = seaPlane.material.uniforms
  const tones = [
    [1, 1, 1],
    [1.33, 0.96, 1.05],
    [0.79, 1.08, 0.96],
    [1.19, 0.942, 1.069],
    [0.97, 1, 0.91],
    [1.4, 0.797, 1.14],
  ].map((c) => new T.Vector3().fromArray(c))
  const raycaster = new T.Raycaster()
  function boatAt(x: number, y: number) {
    if (other !== active) return false
    raycaster.setFromCamera(new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera)
    return raycaster.intersectObject(active.boat, true).length !== 0
  }
  function finish() {
    active.root.visible = other.root.visible = false
    if (goal === 1) active = other
    other = active
    progress = goal = 0
    held = false
  }
  function slide(id: number, direction: number, fraction?: number) {
    if (!held && goal === 1 && other.id !== id) finish()
    if (other.id !== id) {
      other.root.visible = false
      other = get(id)
      progress = 0
    }
    sign = direction
    held = fraction !== undefined
    if (held) progress = fraction!
    goal = held || active === other ? 0 : 1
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
    travellers.position.copy(active.root.position)
    // Share meshes and materials with a temporary copy while both shores are visible.
    if (other !== active) {
      if (!echo) {
        echo = travellers.clone()
        scene.add(echo)
      }
      echo.position.copy(other.root.position)
    } else if (echo) {
      echo.removeFromParent()
      echo = undefined
    }
    water.first.value.set(active.root.position.x, active.root.position.z)
    water.second.value.set(other.root.position.x, other.root.position.z)
    water.shapeA.value.fromArray(contours[active.id])
    water.shapeB.value.fromArray(contours[other.id])
    water.water.value.copy(tones[active.id]).lerp(tones[other.id], progress)
    if (active !== other) renderer.shadowMap.needsUpdate = true
  }
  let period: Period = 'day'
  let theme: Theme = 'autumn'
  const view = { yaw: 0, pitch: 0.595, zoom: 1 }
  const look = v(0, 0.92, 0)
  let basePitch = 0.595,
    baseZoom = 1
  let sampled = 0,
    frameSeconds = 0,
    scale = 1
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
    sampled = 0
    frameSeconds = 0
    scale = 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, Math.sqrt(2800000 / (w * h))))
    renderer.setSize(w, h)
  }
  window.addEventListener('resize', resize)
  resize()
  let time = 0,
    prev = performance.now(),
    nextShadow = 0
  function frame(now: number) {
    const dt = Math.max(0, Math.min(0.08, (now - prev) / 1000))
    prev = now
    if (document.hidden) return
    time += dt
    // Sample after warm-up, then lower the buffer resolution on slower GPUs.
    // The logical viewport and all hit targets stay at their native CSS size.
    if (sampled < 62 && time > 1) {
      frameSeconds += dt
      sampled++
      if (sampled === 62 && frameSeconds > 2.65) {
        scale = Math.max(0.78, Math.sqrt(2.24 / frameSeconds))
        renderer.setPixelRatio(renderer.getPixelRatio() * scale)
      }
    }
    const { snow, evening } = sunMix
    sunMix.time.value = time
    snow.value = T.MathUtils.damp(snow.value, Number(theme === 'snow'), 3.5, dt)
    evening.value = T.MathUtils.damp(evening.value, Number(period === 'dusk'), 3.5, dt)
    const s = snow.value,
      e = evening.value
    sun.color.set('#fff0d8').lerp(new T.Color('#fff9f9'), s).lerp(new T.Color('#ff9f51'), e)
    sky.color.set('#e5f1ff').lerp(new T.Color('#d5e7ff'), s).lerp(new T.Color('#ffd3db'), e)
    sky.intensity = 1.46 - e * 0.42 + s * 0.38
    sun.intensity = 2.78 + e * 1.6 - s * 0.86
    sun.position.set(-10, 11 - 5.5 * e, 4 - 13 * e)
    bounce.intensity = 0.48 + 0.34 * e

    const targets = {
      night: +(period === 'night'),
      dawn: +(period === 'dawn'),
      rain: theme === 'storm' ? 1 : theme === 'rain' ? 0.56 : 0,
      storm: +(theme === 'storm'),
      mist: +(theme === 'mist'),
      overcast:
        theme === 'storm'
          ? 1
          : theme === 'rain'
            ? 0.84
            : theme === 'cloud'
              ? 0.65
              : theme === 'mist'
                ? 0.38
                : 0,
    }
    for (const key of Object.keys(targets) as (keyof typeof targets)[]) {
      const u = sunMix[key]
      u.value = T.MathUtils.damp(u.value, targets[key], 3, dt)
    }
    const n = sunMix.night.value,
      d = sunMix.dawn.value,
      c = sunMix.overcast.value
    sun.intensity *= (1 - 0.81 * c) * (1 - 0.54 * n)
    sun.color.lerp(new T.Color('#ffb87d'), d).lerp(new T.Color('#7caaff'), n)
    sky.color.lerp(new T.Color('#accde8'), c).lerp(new T.Color('#7898df'), n)
    sky.intensity *= 1 - 0.08 * n
    sun.position.x += 20 * d
    sun.position.y -= 4 * d
    bounce.intensity *= 1 - 0.85 * n
    const pitch = view.pitch - 0.595 + basePitch,
      yaw = view.yaw
    const extra = Math.max(0, pitch - basePitch)
    baseZoom = 1 - extra * 0.824
    camera.position
      .copy(look)
      .add(
        v(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(
          44,
        ),
      )
    camera.lookAt(look)
    camera.zoom = T.MathUtils.damp(camera.zoom, view.zoom * baseZoom, 9, dt)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    sail(time, dt, s, yaw)
    people.update(time, dt)
    atmosphere(time)
    if (time >= nextShadow) {
      renderer.shadowMap.needsUpdate = true
      nextShadow = time + 0.064
    }
    render(scene)
  }
  renderer.setAnimationLoop(frame)
  return {
    scene,
    view,
    camera,
    renderer,
    people,
    slide,
    boatAt,
    cancelSlide() {
      if (held) {
        origin = progress
        elapsed = 0
        goal = 0
        held = false
      }
    },
    moving: () => other !== active,
    setTheme(t: Theme, p: Period) {
      period = p
      theme = t
    },
  }
}
