import * as T from 'three'
import { batchStatic, sunMix, v } from './base'
import { sea } from './sea'
import { garden } from './garden'
import { buildings, dock, ground, makeGround } from './terrain'
import { createBuilding } from './buildings'
import { createHarbour } from './harbour'
import { createResidents } from './residents'
import { createLens } from './lens'
import { weather } from './weather'

export type Theme = 'autumn' | 'snow' | 'dusk'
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
    greenery = garden()
  scene.add(seaPlane, makeGround(), greenery)
  const chimneys: T.Vector3[] = []
  const village = buildings.map(({ kind, x, z, rot }) => {
    const model = createBuilding(kind)
    batchStatic(model.root)
    model.root.position.set(x, ground(x, z) - 0.028, z)
    model.root.rotation.y = rot
    scene.add(model.root)
    model.root.updateMatrixWorld(true)
    for (const c of model.chimneys) chimneys.push(c.clone().applyMatrix4(model.root.matrixWorld))
    return model
  })
  const pier = createHarbour()
  pier.root.position.set(dock.x, 0, dock.z)
  pier.root.rotation.y = dock.rot
  scene.add(pier.root)
  const people = createResidents(scene, camera)
  const render = createLens(renderer, camera)
  const atmosphere = weather(scene, chimneys)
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
    evening.value = T.MathUtils.damp(evening.value, Number(theme === 'dusk'), 3.5, dt)
    const s = snow.value,
      e = evening.value
    sun.color.set('#fff0d8').lerp(new T.Color('#fff9f9'), s).lerp(new T.Color('#ff9f51'), e)
    sky.color.set('#e5f1ff').lerp(new T.Color('#d5e7ff'), s).lerp(new T.Color('#ffd3db'), e)
    sky.intensity = 1.46 - e * 0.42 + s * 0.38
    sun.intensity = 2.78 + e * 1.6 - s * 0.86
    sun.position.set(-10, 11 - 5.5 * e, 4 - 13 * e)
    bounce.intensity = 0.48 + 0.34 * e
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
    village.forEach((model) => model.update(time, s))
    pier.update(time)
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
    setTheme(t: Theme) {
      theme = t
    },
  }
}
