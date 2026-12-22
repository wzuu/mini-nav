import { Vector3 } from 'three'
import type { IslandKit } from '../destinations'
import { Model, cream, gold, spin } from './models'
import { TAU } from '../base'

const ink = '#19304c',
  copper = '#c56837',
  mint = '#5fffe6',
  coral = '#ff685f'
function cyber({ landscape: m, lights, ground, r, movable }: IslandKit) {
  for (const [x, z, h] of [
    [-5, -2, 2.7],
    [-3.3, -2.6, 4.8],
    [-1.6, -3, 3],
    [0.6, -3.5, 2],
    [2.2, -3, 3.7],
    [3.8, -2.5, 2.8],
    [5, 0, 2.3],
    [-4, 1.6, 1.5],
  ]) {
    const y = ground(x, z),
      neon = x < 0 ? mint : '#ff4aad'
    m.box(ink, x, y + h / 2, z, 1.36, h, 1.35)
    m.box('#484673', x, y + h, z, 1, 0.45, 1)
    lights.box(neon, x, y + h + 0.22, z, 1.06, 0.07, 1.05)
    for (let i = 0; i < h - 0.3; i += 0.34) {
      for (let j = -1; j <= 1; j++)
        if (r() > 0.25)
          lights.box(r() < 0.8 ? neon : gold, x + j * 0.36, y + i + 0.24, z + 0.68, 0.23, 0.12, 0.035)
      lights.box(neon, x - 0.69, y + i + 0.21, z, 0.04, 0.06, 1.26)
    }
    m.cyl(ink, x, y + h + 0.59, z, 0.038, 0.9)
    lights.ball(coral, x, y + h + 1, z, 0.08)
  }
  for (let i = 0; i < 56; i++) {
    const a = (i * TAU) / 56,
      x = 6 * Math.cos(a),
      z = 3.7 * Math.sin(a)
    const b = ((i + 1) * TAU) / 56
    m.beam([x, 2.54, z], [6 * Math.cos(b), 2.54, 3.7 * Math.sin(b)], 0.13, ink)
    lights.beam([x, 2.62, z], [6 * Math.cos(b), 2.62, 3.7 * Math.sin(b)], 0.05, mint)
    if (i % 7 === 0) m.cyl('#535280', x, 1.6, z, 0.1, 1.9)
  }
  for (let i = 0; i < 4; i++) {
    const car = new Model()
    car.box('#bddcff', 0, 0, 0, 0.48, 0.48, 0.86)
    car.box(ink, 0, 0.045, 0, 0.5, 0.22, 0.81)
    car.box('#ff4296', 0, -0.14, 0, 0.51, 0.05, 0.84)
    movable(car, (o, t) => {
      const a = t * 0.54 - i * 0.251
      o.position.set(6 * Math.cos(a), 2.98, 3.7 * Math.sin(a))
      o.rotation.y = Math.atan2(-6 * Math.sin(a), 3.7 * Math.cos(a))
    })
  }
}

function jiangnan({ landscape: m, place, pond, movable, ground, grove }: IslandKit) {
  pond()
  grove([
    [-6, -2, 2.1],
    [0.1, -4, 1.8],
    [6, -1, 2],
    [-2, 3, 1],
  ])
  for (const [x, z, s] of [
    [-3.4, -2.7, 1.1],
    [-1.6, -3.3, 0.8],
    [2, -3, 1.1],
    [4, -2.5, 0.86],
    [5, 0.55, 0.8],
  ]) {
    place(x, z, -x * 0.065, s, (b) => {
      for (let i = 0; i < 2; i++) {
        const y = i * 1.06
        b.box('#fff6df', 0, y + 0.5, 0, 1.82, 1.1, 1.35)
        for (const sign of [-1, 1]) {
          b.window(sign * 0.44, y + 0.54, 0.7, 0.45, 0.49, '#64362a')
          b.box(ink, 0, y + 1.22, sign * 0.48, 2.24, 0.13, 1.1, 0, sign * 0.37)
          b.ball('#df4021', sign * 0.91, y + 0.72, 0.88, 0.115, 0.19, 0.115)
          b.cyl(gold, sign * 0.91, y + 0.5, 0.88, 0.025, 0.14)
          for (let k = -5; k <= 5; k++)
            b.box('#435369', k * 0.2, y + 1.29, sign * 0.48, 0.05, 0.06, 1.07, 0, sign * 0.37)
        }
        b.box(ink, 0, y + 1.46, 0, 2.35, 0.11, 0.14)
      }
    })
  }
  const y = ground(-4, 1.5) + 0.22
  for (let i = -8; i <= 8; i++) {
    const h = y + 0.74 * (1 - (i * i) / 64)
    m.box('#c5bca8', -4 + i * 0.21, h, 1.24, 0.23, 0.19, 0.76)
    for (const d of [-1, 1]) {
      m.box('#ede4ce', -4 + i * 0.21, h + 0.16, 1.24 + d * 0.35, 0.23, 0.18, 0.08)
      if (i % 2 === 0) m.cyl('#e8dfc6', -4 + i * 0.21, h + 0.25, 1.24 + d * 0.35, 0.06, 0.38)
    }
  }
  const boat = new Model()
  boat.ball('#663b26', 0, 0, 0, 0.77, 0.13, 0.24)
  boat.put('tube', ink, 0, 0.12, 0, 0.23, 0.74, 0.23, 0, 0, spin)
  for (const x of [-0.32, 0, 0.32]) boat.ring('#ab8963', x, 0.12, 0, 0.236, 0, spin)
  movable(boat, (o, t) =>
    o.position.set(-4 + 0.62 * Math.sin(t * 0.5), y + 0.09 + 0.023 * Math.sin(t * 2), 2.14),
  )
}

function steam({ place, chimneys, ground, movable }: IslandKit) {
  for (const [x, z, s] of [
    [-3.4, -2.6, 1.16],
    [2, -3, 0.88],
    [4.8, 0.3, 0.74],
    [-4, 1.5, 0.63],
  ]) {
    place(x, z, 0, s, (b) => {
      b.box(copper, 0, 0.88, 0, 2, 1.78, 1.6)
      for (const d of [-1, 1]) {
        b.cyl(ink, d * 0.68, 1.95, 0, 0.31, 2.2, 0.23)
        for (let i = 0; i < 4; i++) b.cyl(gold, d * 0.68, 1.85 + i * 0.38, 0, 0.33, 0.09)
        b.window(d * 0.65, 0.64, 0.8, 0.35, 0.55)
        chimneys.push(new Vector3(x + d * 0.68 * s, ground(x, z) + 3.1 * s, z))
      }
      b.box(ink, 0, 1.68, 0, 2.19, 0.14, 1.87)
      b.cyl(gold, 0, 1.04, 0.85, 0.11, 0.46)
    })
    const cog = new Model()
    cog.ring(gold, 0, 0, 0, 0.56, 0)
    for (let j = 0; j < 12; j++) {
      const a = (j * TAU) / 12
      cog.box(gold, 0.6 * Math.cos(a), 0.6 * Math.sin(a), 0, 0.18, 0.13, 0.14, 0, 0, a)
      if (j % 3 === 0) cog.beam([0, 0, 0], [0.55 * Math.cos(a), 0.55 * Math.sin(a), 0], 0.08, gold)
    }
    cog.ball(ink, 0, 0, 0, 0.15)
    movable(cog, (o, t) => {
      o.position.set(x, ground(x, z) + 1.25 * s, z + 0.9 * s)
      o.scale.setScalar(s)
      o.rotation.z = t * 0.85
    })
  }
  const air = new Model()
  air.ball('#ffb952', 0, 0, 0, 1.72, 0.64, 0.62)
  for (let i = -2; i <= 2; i++)
    air.ring(copper, i * 0.47, 0, 0, 0.65 * Math.sqrt(1 - ((i * 0.47) / 1.72) ** 2), 0, spin)
  air.box(copper, 0, -0.92, 0, 1, 0.33, 0.43)
  air.box(ink, -1.41, 0, 0, 0.41, 1.3, 0.09)
  for (const x of [-0.39, 0.39]) air.cyl(ink, x, -0.67, 0, 0.03, 0.42)
  movable(air, (o, t) => {
    o.position.set(3 * Math.sin(t * 0.22), 5.45 + 0.24 * Math.cos(t), 0.5)
    o.rotation.y = 0.22 * Math.cos(t * 0.22)
  })
}

function sky({ landscape: m, movable, r }: IslandKit) {
  for (const [x, z, y, s] of [
    [-3, -2, 3.3, 1.42],
    [2, -3, 3.8, 1],
    [4.8, 0, 2.75, 0.92],
    [-4, 1.5, 2.15, 0.79],
  ]) {
    const isle = new Model()
    isle.cyl('#7768a7', 0, -0.56, 0, 0.22, 1.14, 1.31, 9)
    isle.cyl('#66c59c', 0, 0.04, 0, 1.35, 0.19, 1.29)
    for (let j = 0; j < 6; j++) {
      const a = (TAU * j) / 6
      isle.cyl(cream, 0.56 * Math.cos(a), 0.68, 0.56 * Math.sin(a), 0.09, 1.17)
    }
    isle.cyl(gold, 0, 1.27, 0, 0.92, 0.14)
    isle.cyl('#367caa', 0, 1.65, 0, 0.86, 0.69, 0.04)
    isle.finial(1.97)
    for (let i = 0; i < 5; i++)
      isle.box(i % 2 ? mint : '#64c2ff', i * 0.112 - 0.22, -0.84, 1.26, 0.12, 1.9, 0.1)
    const spray = new Model()
    for (let j = 0; j < 12; j++) spray.ball(cream, (r() - 0.5) * 0.59, -r() * 0.9, 1.35, 0.028, 0.078, 0.028)
    movable(spray, (o, t) => {
      o.scale.setScalar(s)
      o.position.set(x, y + 0.15 * Math.sin(t + x) - s * ((2 * t + x + 8) % 0.9), z)
    })
    movable(isle, (o, t) => {
      o.scale.setScalar(s)
      o.position.set(x, y + 0.15 * Math.sin(t + x), z)
    })
  }
  for (let j = 0; j < 15; j++) {
    const a = (j * TAU) / 15
    for (let i = 0; i < 5; i++)
      m.ball(
        '#eefaff',
        9 * Math.cos(a) + r(),
        0.3 + r() * 0.5,
        6.4 * Math.sin(a) + r(),
        0.65 + r(),
        0.51,
        0.91,
      )
  }
}

function forest({ place, grove, movable, r }: IslandKit) {
  grove([
    [-6, -1, 2],
    [0, -4, 3],
    [5, -2, 2.6],
    [6, 1, 1.8],
    [-2, 3, 1.6],
  ])
  place(-3.25, -2.7, 0, 0.88, (b) => {
    b.cyl('#773e29', 0, 1.83, 0, 1.05, 3.8, 0.53)
    for (let i = 0; i < 9; i++) {
      const a = (i * TAU) / 9,
        x = Math.cos(a),
        z = Math.sin(a)
      b.beam([0, 1, 0], [x * 1.68, 0, z * 1.68], 0.45, '#693624', true)
      b.beam([0, 2.2, 0], [x * 1.58, 3.7, z * 1.58], 0.32, '#844928', true)
      b.ball(i % 2 ? '#357f50' : '#83bb4c', x * 1.47, 3.9 + r(), z * 1.47, 1.36, 1.1, 1.32)
    }
    b.ball('#a4ce5e', 0, 5, 0, 1.92, 1.28, 1.86)
    b.arch(0, 0, 1, 0.64, 0.7, ink)
  })
  for (const [x, z, s] of [
    [2, -3, 1.32],
    [4, -2, 0.73],
    [5, 0.4, 1],
    [-4, 1.5, 0.81],
    [-5.6, 2, 0.48],
  ])
    place(x, z, 0, s, (b) => {
      b.cyl(cream, 0, 0.57, 0, 0.66, 1.18, 0.48)
      b.ball(coral, 0, 1.37, 0, 1.01, 0.67, 1.01)
      for (let j = 0; j < 10; j++)
        b.ball(cream, 0.84 * Math.cos(j * 2.4), 1.68, 0.84 * Math.sin(j * 2.4), 0.11)
      b.window(0, 0.56, 0.61, 0.36, 0.45)
    })
  const bugs = new Model()
  for (let i = 0; i < 72; i++) bugs.ball('#ffff64', r() * 12 - 6, 1 + r() * 2, r() * 7 - 3, 0.045)
  movable(
    bugs,
    (o, t) => {
      o.rotation.y = t * 0.08
      o.position.y = 0.3 * Math.sin(t * 2)
    },
    true,
  )
}

function space({ landscape: m, place, movable, lights, ground }: IslandKit) {
  for (const [x, z, s] of [
    [-3, -2.5, 1.4],
    [2, -3, 1],
    [5, 0.4, 0.87],
  ]) {
    place(x, z, 0, s, (b) => {
      b.cyl(cream, 0, 0.71, 0, 0.86, 1.46)
      b.cyl(ink, 0, 1.04, 0, 0.89, 0.42)
      b.ball('#a8d7fa', 0, 1.46, 0, 0.83, 0.69, 0.83)
      for (const d of [-1, 1]) {
        b.box(ink, d * 1.48, 1.4, 0, 1.14, 0.085, 1.21, 0, 0.35)
        for (let i = -2; i <= 2; i++)
          b.box('#6281be', d * 1.48 + i * 0.21, 1.46, 0, 0.024, 0.04, 1.2, 0, 0.35)
      }
    })
    lights.ring(mint, x, ground(x, z) + 0.8 * s, z, 0.91 * s)
  }
  m.ball('#ec885e', 3.7, 5, -5, 1.44)
  m.ring(gold, 3.7, 5, -5, 2.22, 1.15)
  for (let j = 0; j < 3; j++) {
    const a = new Model()
    a.box(cream, 0, 0, 0, 0.46, 0.57, 0.35)
    a.ball('#f7fcff', 0, 0.52, 0, 0.35)
    a.ball(ink, 0, 0.53, 0.18, 0.32, 0.22, 0.19)
    for (const d of [-1, 1]) {
      a.box(cream, d * 0.14, -0.41, 0, 0.18, 0.39, 0.2)
      a.box(cream, d * 0.36, 0.13, 0, 0.18, 0.48, 0.2, 0, 0, d * 0.7)
    }
    movable(a, (o, t) => {
      o.position.set(-4 + j * 1.17, 2.35 + 0.32 * Math.sin(t + j), 1.42)
      o.rotation.z = 0.25 * Math.cos(t + j)
    })
  }
}

function ocean({ place, movable, pond, r }: IslandKit) {
  pond()
  for (let i = 0; i < 28; i++) {
    const a = (i * TAU) / 28
    place(6.5 * Math.cos(a), 3.88 * Math.sin(a), a, 0.55 + r(), (b) => {
      const c = [coral, '#ffa73b', '#ae57be', '#ed5884'][i % 4]
      b.ball('#516e98', 0, 0, 0, 0.57, 0.4, 0.5)
      for (let j = -2; j <= 2; j++) {
        const x = j * 0.23,
          y = 0.8 + r() * 0.83
        b.beam([0, 0.12, 0], [x, 0.67, 0], 0.12, c, true)
        b.cyl(c, x, (y + 0.67) / 2, 0, 0.077, y - 0.67, 0.051)
        b.ball(c, x, y, 0, 0.075)
      }
    })
  }
  for (const x of [-3.35, 2.1, 4.7])
    place(x, x > 4 ? 0.42 : -2.8, 0, 1, (b) => {
      b.cyl('#247498', 0, 0.82, 0, 1, 1.72, 0.83)
      b.ball('#71efff', 0, 1.62, 0, 0.86, 0.87, 0.86)
      for (let i = 0; i < 3; i++) b.ring(gold, 0, 0.3 + i * 0.64, 0, 1 - 0.057 * i)
      b.ring(cream, 0, 0.9, 0.96, 0.34, 0)
    })
  const sub = new Model()
  sub.ball('#ffc12f', 0, 0, 0, 1.46, 0.64, 0.58)
  sub.box(gold, 0, 0.61, 0, 0.69, 0.45, 0.43)
  sub.cyl(ink, 0, 1, 0, 0.06, 0.51)
  sub.box(ink, 0.12, 1.22, 0, 0.32, 0.13, 0.13)
  for (let i = -1; i < 2; i++) {
    sub.ball(ink, i * 0.5, 0, 0.53, 0.19, 0.19, 0.1)
    sub.ring(cream, i * 0.5, 0, 0.62, 0.17, 0)
  }
  movable(sub, (o, t) => {
    o.position.set(3.3 * Math.cos(t * 0.27), 3.56 + 0.21 * Math.sin(t), 1)
    o.rotation.y = 0.18 * Math.sin(t * 0.42)
  })
  const fish = new Model()
  for (let i = 0; i < 19; i++) {
    const x = r() * 3,
      y = r() * 1.6,
      z = r() * 1.6
    fish.ball(i % 2 ? gold : coral, x, y, z, 0.21, 0.12, 0.074)
    fish.ball(cream, x - 0.2, y, z, 0.063, 0.11, 0.05)
  }
  movable(fish, (o, t) => {
    o.position.set(4.8 * Math.sin(t * 0.51), 1.98, 3 * Math.cos(t * 0.51))
    o.rotation.y = t * 0.51
  })
}
export const newIslands = [cyber, jiangnan, steam, sky, forest, space, ocean]
