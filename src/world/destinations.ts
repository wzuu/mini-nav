import { newIslands } from './islands/newIslands'
import { sakura } from './islands/sakura'
import { tropical } from './islands/tropical'
import { snow } from './islands/snow'
import { desert } from './islands/desert'
import { moon } from './islands/moon'
import * as T from 'three'
import { frosted, random, TAU, v, sunMix } from './base'
import { gold, cream, red, ice, spin, Model, tree, crystal } from './islands/models'
import type { Layout } from './layout'
import {
  ground as baseGround,
  shadeSpots,
  radial,
  isPath as pathTest,
  routes,
  coastX as coast,
} from './terrain'

function createKit(id: number, layout: Layout) {
  const paths = routes(layout)
  const isPath = (x: number, z: number, pad: number) => pathTest(x, z, pad, paths)
  const ground = (x: number, z: number) => baseGround(x, z, layout)
  const coastX = (x: number, z: number, i: number) => coast(x, z, i, layout)
  const group = new T.Group(),
    r = random(315 * id),
    landscape = new Model(),
    lights = new Model()
  const motion: ((time: number) => void)[] = []
  const chimneys: T.Vector3[] = []
  function place(
    x: number,
    z: number,
    angle: number,
    scale: number,
    build: (m: Model) => void,
    y = ground(x, z),
  ) {
    const m = new Model()
    build(m)
    const part = m.mesh()
    const matrix = new T.Matrix4().compose(
      v(x, y, z),
      new T.Quaternion().setFromAxisAngle(v(0, 1, 0), angle),
      v(scale, scale, scale),
    )
    landscape.add(part.geometry, matrix, whitePure)
    part.geometry.dispose()
    part.material.dispose()
    shadeSpots.push([x, z, scale > 1.3 ? 0.48 * scale : 1.41 * scale])
  }
  const whitePure = '#ffffff'
  function movable(m: Model, step: (o: T.Mesh, t: number) => void, glowing = false) {
    const o = glowing ? m.mesh(new T.MeshBasicMaterial({ vertexColors: true })) : m.mesh()
    o.userData.dynamic = true
    group.add(o)
    motion.push((t) => step(o, t))
  }
  const grove = (list: number[][]) => {
    for (const [x, z, h] of list) place(x, z, r() * TAU, h, (b) => tree(b, id, 1, r))
  }
  const pond = (frozen = false) => {
    const x = -4.064,
      z = 1.536,
      y = ground(x, z) + 0.272
    landscape.put('tube', frozen ? '#c5edfa' : '#78ceaa', x, y - 0.23, z, 1.953, 0.432, 1.231, 0.241)
    landscape.put('tube', frozen ? '#72c6e4' : '#2099ac', x, y - 0.202, z, 1.855, 0.42, 1.138, 0.241)
    for (let j = 0; j < 35; j++) {
      const a = (TAU * j) / 35,
        u = 1.915 * Math.cos(a),
        w = 1.205 * Math.sin(a),
        s = 0.177 + 0.132 * r()
      landscape.put(
        'rock',
        frozen ? ice : j % 3 ? '#818582' : '#9d968e',
        x + u * 0.971 + w * 0.238,
        y - 0.094,
        z + w * 0.971 - u * 0.238,
        s,
        s * 1.29,
        s,
        r(),
        0,
        0.143,
        0.31,
      )
    }
    for (let j = 0; j < 9; j++) {
      const a = j * 2.39
      landscape.put(
        'tube',
        frozen ? ice : '#7fc157',
        x + Math.cos(a) * 1.354,
        y + 0.018,
        z + Math.sin(a) * 0.789 - Math.cos(a) * 0.329,
        0.078 + r() * 0.115,
        0.022,
        0.102,
        0.2,
      )
    }
    if (!frozen)
      for (let k = 0; k < 4; k++) {
        const fish = new Model()
        fish.ball(k % 2 ? '#ff6339' : cream, 0, 0, 0, 0.074, 0.043, 0.175)
        fish.ball(red, 0, 0, 0.078, 0.073, 0.051, 0.069)
        fish.put('detail', cream, 0, 0, -0.165, 0.079, 0.034, 0.081)
        movable(fish, (o, t) => {
          const a = k * 1.513 + t * 0.53
          o.position.set(x + Math.sin(a) * 1.127, y + 0.034, z + 0.492 * Math.cos(a) - 0.23 * Math.sin(a))
          o.rotation.y = a + spin + 0.13 * Math.sin(t * 5)
        })
      }
  }
  return { chimneys, ground, group, grove, landscape, lights, motion, movable, place, pond, r, finish }
  function finish() {
    // Terrain-following fence rails and hand-placed border details.
    function fence(x: number, z: number, dx: number, dz: number, count: number) {
      const c = id === 1 ? red : id === 3 ? '#83432c' : id === 5 ? '#584283' : '#a66a39'
      for (let j = 0; j <= count; j++) {
        const xx = x + j * dx,
          zz = z + j * dz,
          y = ground(xx, zz)
        landscape.cyl(c, xx, y + 0.187, zz, 0.072, 0.479, 0.062, 8)
        landscape.ball(id === 3 ? ice : gold, xx, y + 0.438, zz, 0.083, 0.05, 0.083)
        if (j)
          for (const h of [0.123, 0.314]) {
            landscape.beam(
              [xx - dx, ground(xx - dx, zz - dz) + h, zz - dz],
              [xx, y + h, zz],
              0.063,
              id === 2 ? cream : c,
              true,
            )
          }
      }
    }
    if (id !== 4) {
      fence(-4.561, 4.063, 0.693, 0.104, 3)
      fence(2.237, 4.427, 0.616, -0.228, 3)
    }
    if (id === 1 || id === 5) fence(2.187, -1.827, 0.573, -0.132, 4)
    for (let i = 0; i < 85; i++) {
      const x = -6.414 + r() * 13.24,
        z = -1 + r() * 5.537
      if (!isPath(x, z, -0.11)) continue
      landscape.put('rock', id === 3 ? ice : cream, x, ground(x, z) + 0.008, z, 0.086, 0.016, 0.06, r() * 6)
    }
    // Clumps, flowers and loose stones soften the margins of the paths.
    const greens = [
      [],
      ['#4ba057', '#8ec644', '#236f4a'],
      ['#309a5c', '#adc83a', '#219777'],
      [ice, '#b3d5eb', '#478681'],
      ['#b28b40', '#517e4a', '#c7aa56'],
      ['#6953b5', '#308e96', '#ae65bc'],
      ['#524a87', '#716ab3', '#354471'],
      ['#419763', '#678641', '#96bc65'],
      ['#8d6738', '#768540', '#a59856'],
      ['#70dcb7', '#70c991', '#609cb1'],
      ['#4aaf53', '#247a55', '#80c241'],
      ['#867797', '#59617a', '#aba7b3'],
      ['#60d5b5', '#168e93', '#4393b4'],
    ][id]
    for (let j = 0; j < 1150; j++) {
      const baseX = 17 * r() - 8.5,
        z = 11 * r() - 5.5,
        x = coastX(baseX, z, id),
        d = radial(baseX, z)
      if (d > 0.992 || isPath(x, z, 0.065) || (Math.abs(x) < 1.9 && z > 4.25)) continue
      if (x < -2 && x > -6 && z > 0.25 && z < 3.12) continue
      const y = ground(baseX, z),
        s = (0.052 + 0.25 * r() ** 3) * (d > 0.797 ? 1.5 : 0.729),
        c = greens[j % 3]
      if (id === 5 && j % 9 === 0) {
        crystal(landscape, x, y, z, s * 2.173)
        continue
      }
      if (id === 2 || id === 4) {
        if (j % 3 !== 0) {
          landscape.put('detail', j % 2 ? '#fff5b9' : '#dc8b4f', x, y, z, s * 0.47, s * 0.24, s * 0.364)
          continue
        }
      }
      if (s > 0.201) landscape.put('rock', c, x, y + 0.17 * s, z, s, 0.84 * s, s, 7 * r(), 0, 0.14, 0.4)
      else
        for (let k = 0; k < 3; k++)
          landscape.put('detail', c, x, y + s * 0.477, z, s * 0.237, s, 0.337 * s, k * 2, 0.76, 0, 0.332)
      if (j % 3 === 0 && id !== 3)
        landscape.ball([cream, '#ff7685', gold, '#ffd9f2'][j % 4], x, y + s, z, 0.068, 0.054, 0.074)
    }

    const town = landscape.mesh()
    // Preserve a soft glow on the window panes when ambient light falls.
    const colors = town.geometry.getAttribute('color')
    const lightMap = new Float32Array(colors.count)
    for (let i = 0; i < colors.count; i++) {
      if (
        colors.getX(i) > 0.91 &&
        colors.getY(i) > 0.51 &&
        colors.getY(i) < 0.655 &&
        colors.getZ(i) > 0.105 &&
        colors.getZ(i) < 0.165
      )
        lightMap[i] = 1
    }
    town.geometry.setAttribute('pane', new T.BufferAttribute(lightMap, 1))
    frosted(town, 0.889)
    const frost = town.material.onBeforeCompile
    town.material.onBeforeCompile = (shader, renderer) => {
      frost.call(town.material, shader, renderer)
      shader.uniforms.uDusk = sunMix.evening
      shader.uniforms.uNight = sunMix.night
      shader.vertexShader =
        'attribute float pane; varying float windowLight;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n windowLight=pane;')
      shader.fragmentShader =
        'varying float windowLight;uniform float uNight,uDusk;\n' +
        shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(1.,.47,.07)*windowLight*(uDusk*.65+uNight*1.35);',
        )
    }
    town.material.customProgramCacheKey = () => 'destinationLights'
    group.add(town)
    if (lights.p.length) group.add(lights.mesh(new T.MeshBasicMaterial({ vertexColors: true })))
    return { group, chimneys, update: (t: number) => motion.forEach((f) => f(t)) }
  }
}

export type IslandKit = ReturnType<typeof createKit>
const builders = [sakura, tropical, snow, desert, moon, ...newIslands]
export function destination(id: number, layout: Layout) {
  const kit = createKit(id, layout)
  builders[id - 1](kit)
  return kit.finish()
}
