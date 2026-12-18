import * as T from 'three'
import { TAU, sunMix } from '../base'
import { Model, cream, wood, gold, red, white, jade, spin, beacon, hut, parasol } from './models'
import type { IslandKit } from '../destinations'
export function tropical({ movable, place, grove, landscape, lights, motion, ground, group }: IslandKit) {
  place(-3.435, -2.737, 0.33, 1, beacon)
  place(2.241, -3.021, -0.228, 1.03, (b) => hut(b, '#0c9d9a', '#fb7652'))
  place(4.863, 0.122, -0.612, 0.951, (b) => hut(b, '#f89125', '#5cbdb2', true))
  grove([
    [-6.758, -0.847, 3.15],
    [-5.623, -2.526, 2.886],
    [-1.417, -3.279, 3.17],
    [-0.562, -2.594, 1.92],
    [4.613, -2.845, 2.923],
    [6.071, -1.479, 3.357],
    [6.889, 1.386, 2.245],
    [-6.59, 1.99, 2.12],
    [5.324, 3.369, 1.854],
  ])
  place(-4.846, 1.643, 0.3, 1, (b) => parasol(b, red))
  place(-2.913, 1.062, 0.248, 0.924, (b) => parasol(b, '#12bcb4'))
  for (let i = 0; i < 3; i++) {
    const x = -2.867 + 0.356 * i,
      z = -2.108
    landscape.put(
      'blob',
      [gold, '#2fcac8', red][i],
      x,
      ground(x, z) + 0.509,
      z,
      0.195,
      0.808,
      0.079,
      0,
      0.16,
      0.141,
    )
  }

  for (let i = 0; i < 4; i++) {
    const x = -1.263 + i * 0.306,
      z = -2.004
    landscape.put('blob', [red, gold, white, jade][i], x, ground(x, z) + 0.202, z, 0.145, 0.118, 0.282)
  }
  for (const [x, z] of [
    [-5.01, 3.043],
    [3.046, 4.413],
    [0.442, 0.358],
    [-1.88, 3.919],
  ]) {
    const y = ground(x, z)
    for (let k = 0; k < 5; k++)
      landscape.put(
        'detail',
        '#fb6530',
        x + Math.sin((k * TAU) / 5) * 0.12,
        y + 0.062,
        z + Math.cos((k * TAU) / 5) * 0.12,
        0.06,
        0.053,
        0.155,
        (k * TAU) / 5,
      )
  }

  const yacht = new Model()
  yacht.ball(cream, 0, 0, 0, 0.7, 0.16, 0.22)
  yacht.cyl(wood, 0, 0.6, 0, 0.028, 1.18)
  for (let i = 0; i < 13; i++) {
    const w = 0.48 * (1 - i / 14)
    yacht.box(i % 4 === 0 ? red : cream, w / 2, 0.22 + i * 0.073, 0, w, 0.079, 0.045)
  }
  movable(yacht, (o, t) => {
    o.position.set(
      8.85 + 1.8 * Math.sin(t * 0.093),
      0.13 + 0.055 * Math.sin(t * 2),
      -5.7 + 1.06 * Math.cos(t * 0.093),
    )
    o.rotation.z = 0.09 * Math.sin(t * 1.4)
  })
  // A pair of warm, tapered beams sweeps the bay after sunset.
  const beams = new T.Group()
  const lanternGlass = new T.MeshBasicMaterial({
    color: '#fff8af',
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  for (const s of [-1, 1]) {
    const shaft = new T.Mesh(new T.CylinderGeometry(0.66, 0.155, 4.2, 24, 1, true), lanternGlass)
    shaft.position.x = 2.2 * s
    shaft.rotation.z = -s * spin
    beams.add(shaft)
  }
  beams.position.set(-3.435, ground(-3.435, -2.737) + 3.78, -2.737)
  group.add(beams)
  motion.push((t) => {
    beams.rotation.y = 0.72 * t
    lanternGlass.opacity = 0.063 + 0.17 * sunMix.night.value + 0.116 * sunMix.evening.value
  })
  lights.cyl('#ffdb65', -3.435, beams.position.y, -2.737, 0.487, 0.568)
}
