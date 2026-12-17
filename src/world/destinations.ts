import * as T from 'three'
import { Batch, frosted, random, TAU, tint, v, sunMix, type XYZ } from './base'
import { ground, shadeSpots, radial, isPath, coastX } from './terrain'

const gold = '#ffc14c',
  cream = '#fff0c9',
  dark = '#462731',
  wood = '#98502f',
  red = '#da3421',
  white = '#fffcf1',
  blue = '#29465e',
  jade = '#19928a',
  ice = '#edfaff'
const frustum = (a: number, b: number, n = 16) => new T.CylinderGeometry(a, b, 1, n)
const dome = new T.SphereGeometry(1, 24, 10, 0, TAU, 0, Math.PI / 2)
const torus = new T.TorusGeometry(1, 0.052, 6, 36)
const spin = Math.PI / 2
type Paint = T.ColorRepresentation
class Model extends Batch {
  box(
    color: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ry = 0,
    rx = 0,
    rz = 0,
  ) {
    this.put('bevel', color, x, y, z, w, h, d, ry, rx, rz, 0.12)
  }
  ball(color: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
    this.put('blob', color, x, y, z, w, h, d, 0, 0, 0, 0.24)
  }
  cyl(color: Paint, x: number, y: number, z: number, r: number, h: number, top = r, n = 16) {
    this.put(frustum(top, r, n), color, x, y, z, 1, h, 1, 0, 0, 0, 0.21)
  }
  ring(color: Paint, x: number, y: number, z: number, r: number, rx = spin, ry = 0) {
    this.put(torus, color, x, y, z, r, r, r, ry, rx)
  }
  finial(y: number, x = 0, z = 0) {
    this.cyl(gold, x, y + 0.31, z, 0.07, 0.63, 0.009)
    this.ball(gold, x, y + 0.14, z, 0.125)
    this.ball(gold, x, y + 0.36, z, 0.07)
  }
  window(x: number, y: number, z: number, w: number, h: number, frame: Paint = dark) {
    this.box(frame, x, y, z, w + 0.14, h + 0.14, 0.105)
    this.box(blue, x, y, z + 0.04, w, h, 0.074)
    this.box('#ffc568', x, y + 0.018, z + 0.075, w * 0.89, h * 0.88, 0.04)
    this.box(frame, x, y, z + 0.105, 0.041, h, 0.045)
    this.box(frame, x, y, z + 0.108, w, 0.045, 0.045)
    this.box(cream, x, y - h / 2 - 0.055, z + 0.08, w + 0.23, 0.07, 0.2)
  }
  arch(x: number, y: number, z: number, w: number, h: number, color: Paint) {
    this.box(color, x, y + h * 0.5, z, w, h, 0.1)
    this.put('tube', color, x, y + h, z, w * 0.5, 0.101, w * 0.5, 0, spin)
  }
}
function tree(b: Model, kind: number, s: number, r: () => number) {
  if (kind === 3) {
    b.cyl(wood, 0, 0.25 * s, 0, 0.075 * s, 0.56 * s)
    for (let i = 0; i < 4; i++) {
      const y = (0.37 + i * 0.16) * s,
        w = (0.295 - 0.044 * i) * s
      b.cyl(i % 2 ? '#165557' : '#287263', 0, y, 0, w, 0.39 * s, 0.022, 10)
      b.cyl(ice, 0, y + 0.045 * s, 0, 0.91 * w, 0.38 * s, 0.01, 10)
    }
    return
  }
  if (kind === 2 || kind === 4) {
    const k = kind === 4 ? 0.76 : 1
    for (let i = 0; i < 11; i++) {
      const t = i / 11
      b.cyl(
        i % 2 ? '#854427' : '#ad6437',
        -0.17 * s * Math.sin(t * 3),
        s * (t * 0.72 + 0.019),
        0,
        s * (0.064 - 0.025 * t),
        s * 0.107,
        s * (0.05 - 0.02 * t),
        9,
      )
    }
    for (let j = 0; j < 11; j++) {
      const a = (TAU * j) / 11,
        bend = j % 2 ? 0.13 : 0.27,
        h = 0.74
      const c = kind === 4 ? ['#409447', '#197363', '#68a544'] : ['#61bc35', '#2d9e45', '#95c923']
      for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4,
          d = t * 0.46 * s * k
        b.put(
          'detail',
          c[j % 3],
          Math.sin(a) * d,
          s * (h + 0.16 * Math.sin(t * 2.7) - t * t * bend),
          Math.cos(a) * d,
          0.082 * s * (1 - t * 0.58),
          0.032 * s,
          0.122 * s * k,
          a,
          -(0.86 * Math.cos(t * 2.7) - t * bend * 4),
          0,
          0.15,
        )
      }
    }
    for (let j = 0; j < 3; j++)
      b.ball('#6e381e', Math.sin(j * 2.1) * s * 0.073, 0.69 * s, Math.cos(j * 2.1) * s * 0.073, 0.065 * s)
    return
  }
  const pink = kind === 1
  const shades = pink
    ? ['#f880aa', '#ffbbcc', '#ff94ba', '#ffd1dc']
    : ['#513087', '#7261d4', '#a480eb', '#695cd0']
  b.beam([0, 0, 0], [-0.08 * s, 0.49 * s, 0.014 * s], s * 0.127, dark, true)
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4,
      w = (0.197 + r() * 0.083) * s,
      d = i > 4 ? 0.11 : 0.249
    const x = Math.cos(a) * s * d,
      z = Math.sin(a) * s * d,
      h = s * (i > 4 ? 0.82 : 0.61) + 0.14 * r()
    b.beam([-0.047 * s, 0.3 * s, 0], [x, h, z], s * 0.067, wood, true)
    b.ball(shades[i % 4], x, h, z, w, w * 0.81, w)
    for (let j = 0; j < 4; j++)
      b.put(
        'rock',
        shades[(i + j) % 4],
        x + Math.sin(j * 1.6) * w * 0.78,
        h + r() * 0.12,
        z + Math.cos(j * 1.6) * w * 0.78,
        w * 0.59,
        w * 0.62,
        w * 0.61,
        a,
        0,
        0,
        0.31,
      )
  }
}
function shrineRoof(b: Model, y: number, w: number, depth: number, high: number) {
  for (let side of [-1, 1]) {
    for (let j = -10; j <= 10; j++) {
      const x = (j * w) / 21,
        rise = 0.17 * (j / 10) ** 4
      for (let k = 0; k < 4; k++) {
        const t = (k + 0.5) / 4,
          dy = high * (1 - t) ** 1.62
        b.box(
          k % 2 ? '#264359' : '#304c66',
          x,
          y + dy + rise * t,
          (side * t * depth) / 2,
          w / 20,
          0.127,
          depth * 0.173,
          0,
          side * Math.atan((high * 3.24 * (1 - t) ** 0.62 - rise * 2) / depth),
        )
      }
      b.ball(j % 3 === 0 ? gold : '#53748c', x, y + rise, side * depth * 0.495, w / 42, 0.049, 0.062)
    }
  }
  b.box(red, 0, y - 0.11, 0, w * 0.918, 0.16, depth * 0.88)
  b.box(gold, 0, y - 0.035, 0, w * 0.93, 0.046, depth * 0.9)
  b.box('#273842', 0, y + high + 0.025, 0, w + 0.12, 0.14, 0.18)
  for (const i of [-1, 1]) b.ball(gold, (i * w) / 2, y + high + 0.09, 0, 0.087)
}
function tier(b: Model, y: number, width: number, h: number) {
  for (let side = 0; side < 4; side++) {
    const a = side * spin
    const pt = (i: number, j: number): XYZ => {
      const f = j / 5,
        u = i / 8,
        r = width * 0.5 * (1 - 0.79 * f)
      return [
        r * (u * Math.cos(a) + Math.sin(a)),
        y + h * f ** 1.67 + 0.157 * (1 - f) * u ** 4,
        r * (Math.cos(a) - u * Math.sin(a)),
      ]
    }
    for (let i = -8; i < 8; i++) {
      for (let j = 0; j < 5; j++) {
        const a0 = pt(i, j),
          b0 = pt(i + 1, j),
          c = pt(i, j + 1),
          d = pt(i + 1, j + 1)
        facets(b, [...a0, ...b0, ...c, ...c, ...b0, ...d], j % 2 ? '#294559' : '#32536b')
        b.beam(a0, c, i === -8 ? 0.066 : 0.032, i === -8 ? gold : '#53718b', true)
      }
      b.beam(pt(i, 0), pt(i + 1, 0), 0.079, blue)
      b.ball(i % 4 === 0 ? gold : '#52718b', ...pt(i, 0), 0.041)
    }
    b.ball(gold, ...pt(-8, 0), 0.086)
  }
  b.box(red, 0, y - 0.079, 0, width * 0.75, 0.142, width * 0.75)
  b.box(gold, 0, y - 0.022, 0, width * 0.777, 0.049, width * 0.777)
}
function temple(b: Model) {
  b.box('#9b8985', 0, 0.015, 0, 2.38, 0.36, 2.33)
  for (let i = 0; i < 5; i++) {
    const y = 0.18 + 0.783 * i,
      w = 1.86 - i * 0.195
    b.box(cream, 0, y + 0.28, 0, w, 0.61, w)
    b.box(red, 0, y + 0.12, 0, w + 0.12, 0.17, w + 0.12)
    for (const s of [-1, 1]) {
      for (const k of [-1, 1]) b.cyl(red, (s * w) / 2, y + 0.28, (k * w) / 2, 0.078, 0.66)
      for (let j = -2; j <= 2; j++) {
        b.box(dark, (s * w) / 2, y + 0.368, j * w * 0.152, 0.068, 0.296, w * 0.11)
        b.box(j === 0 ? gold : dark, j * w * 0.152, y + 0.368, (s * w) / 2, w * 0.11, 0.296, 0.091)
      }
    }
    tier(b, y + 0.62, w + 0.942, i === 4 ? 0.594 : 0.394)
    for (const s of [-1, 1]) {
      b.box(red, 0, y + 0.23, s * w * 0.555, w + 0.313, 0.049, 0.043)
      for (let n = -4; n <= 4; n++) b.box(red, n * w * 0.124, y + 0.176, s * w * 0.555, 0.042, 0.193, 0.054)
    }
  }
  b.finial(4.48)
  b.arch(0, 0.141, 0.976, 0.486, 0.312, dark)
  for (let i = 0; i < 3; i++) b.box('#bfaa98', 0, 0.135 - i * 0.055, 1.16 + i * 0.147, 1.02, 0.16, 0.28)
}
function lantern(b: Model, x: number, y: number, z: number) {
  b.ball('#ff4628', x, y, z, 0.144, 0.208, 0.146)
  b.cyl(dark, x, y + 0.185, z, 0.096, 0.065)
  b.cyl(gold, x, y - 0.18, z, 0.09, 0.04)
  b.cyl('#ffbc44', x, y - 0.27, z, 0.019, 0.19)
}
function torii(b: Model) {
  for (const i of [-1, 1]) {
    b.cyl(red, i * 1.09, 1.06, 0, 0.147, 2.27, 0.101)
    b.cyl(blue, i * 1.09, 0.22, 0, 0.17, 0.56, 0.165)
    b.cyl(gold, i * 1.09, 0.49, 0, 0.17, 0.076)
    lantern(b, i * 0.804, 1.28, 0)
  }
  b.box(red, 0, 1.65, 0, 2.97, 0.153, 0.136)
  b.box(red, 0, 2.054, 0, 3.38, 0.226, 0.255)
  b.box(dark, 0, 2.23, 0, 3.56, 0.168, 0.34)
  b.box(gold, 0, 1.885, 0.163, 0.36, 0.49, 0.077)
  b.box(blue, 0, 1.885, 0.21, 0.286, 0.41, 0.026)
  for (let i of [-1, 1]) b.box(dark, i * 1.733, 2.287, 0, 0.47, 0.165, 0.343, 0, 0, i * 0.257)
}
function teaHouse(b: Model) {
  b.box(wood, 0, 0.18, 0, 3.28, 0.45, 2.07)
  b.box(cream, 0, 0.96, 0, 2.84, 1.47, 1.75)
  for (let i = -4; i <= 4; i++) b.box(dark, i * 0.347, 0.97, 0.88, 0.066, 1.42, 0.079)
  for (let i = -1; i <= 1; i++) b.box(dark, 0, 0.98 + i * 0.54, 0.89, 2.89, 0.054, 0.072)
  shrineRoof(b, 1.86, 3.55, 2.56, 0.67)
  for (let i = -3; i <= 3; i++) b.box(i % 2 ? '#38697b' : '#315269', i * 0.282, 1.416, 1.07, 0.27, 0.54, 0.04)
  for (let side of [-1, 1]) {
    b.box(red, side * 1.37, 0.924, 1.02, 0.127, 1.68, 0.125)
    lantern(b, side * 1.19, 1.368, 1.242)
  }
  b.box(wood, 0, 0.27, 1.167, 1.27, 0.185, 0.39)
}
function beacon(b: Model) {
  for (let i = 0; i < 5; i++) {
    const w = 0.983 - 0.095 * i,
      y = 0.332 + 0.66 * i
    b.cyl(i % 2 ? '#e34229' : white, 0, y, 0, w, 0.69, w - 0.095, 24)
    if (i % 2 === 0) b.window(0, y, w - 0.045, 0.229, 0.323, blue)
  }
  for (const [h, r, c] of [
    [0.08, 1.05, blue],
    [3.32, 0.82, red],
    [3.415, 0.877, blue],
    [4.12, 0.672, blue],
  ] as const)
    b.cyl(c, 0, h, 0, r, 0.134, r, 24)
  b.cyl('#ffde72', 0, 3.788, 0, 0.486, 0.72)
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12,
      x = Math.sin(a),
      z = Math.cos(a)
    b.cyl(blue, x * 0.498, 3.78, z * 0.498, 0.03, 0.69)
    b.cyl(blue, x * 0.834, 3.633, z * 0.834, 0.021, 0.378)
  }
  b.ring(blue, 0, 3.819, 0, 0.837)
  b.cyl('#ec3824', 0, 4.36, 0, 0.747, 0.458, 0.133, 24)
  b.finial(4.55)
  b.arch(0, 0.089, 0.959, 0.485, 0.662, wood)
}
function hut(b: Model, roof: string, wall: string, stall = false) {
  b.box(wood, 0, 0.139, 0, 3.15, 0.369, 2.09)
  b.box(wall, 0, 0.926, 0, 2.833, 1.356, 1.786)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 0.318
      b.box(i % 2 ? roof : tint(roof, 0.9), x, 2.086, s * 0.643, 0.355, 0.182, 1.606, 0, s * 0.608)
      b.box(cream, x, 1.627, s * 1.278, 0.337, 0.147, 0.175)
    }
    b.box(wood, s * 1.342, 1, 0.889, 0.125, 1.64, 0.155)
    b.window(s * 0.882, 0.968, 0.916, 0.506, 0.546, cream)
    for (let i = 0; i < 7; i++) b.box(wall, s * 1.354, 1.647 + i * 0.118, 0, 0.143, 0.137, 1.86 - i * 0.258)
  }

  for (let i = -1; i <= 1; i += 2) {
    for (let j = 1; j <= 4; j++)
      b.box(tint(roof, 0.81), 0, 1.593 + j * 0.19, i * (1.281 - j * 0.269), 3.493, 0.047, 0.067, 0, i * 0.607)
    for (let j = -1; j <= 1; j++) b.box(cream, i * 0.89 + j * 0.167, 1.452, 1.011, 0.036, 0.235, 0.026)
  }
  b.box(cream, 0, 2.586, 0, 3.58, 0.17, 0.163)
  b.box(wood, 0, 0.842, 0.907, 0.638, 1.184, 0.175)
  b.ball(gold, 0.207, 0.852, 1, 0.064)
  if (stall) {
    b.box(wood, 0, 0.486, 1.136, 2.409, 0.61, 0.536)
    for (let i = -4; i <= 4; i++) {
      b.box(i % 2 ? cream : red, i * 0.3, 1.499, 1.193, 0.3, 0.091, 0.755, 0, 0.201)
      b.box(i % 2 ? cream : red, i * 0.3, 1.339, 1.535, 0.298, 0.205, 0.088)
      for (let j = 0; j < 2; j++)
        b.ball([red, gold, '#a5cf3b'][Math.abs(i) % 3], i * 0.236, 0.865, 1.008 + j * 0.204, 0.112)
    }
  }
}
function parasol(b: Model, col: string) {
  b.cyl(wood, 0, 0.629, 0, 0.048, 1.52)
  for (let j = 0; j < 10; j++) {
    b.put(
      new T.CylinderGeometry(0.026, 0.858, 0.398, 2, 1, false, (j * TAU) / 10, TAU / 10),
      j % 2 ? white : col,
      0,
      1.405,
      0,
      1,
      1,
      1,
    )
    b.ball(
      j % 2 ? white : col,
      Math.sin(((j + 0.5) * TAU) / 10) * 0.806,
      1.216,
      Math.cos(((j + 0.5) * TAU) / 10) * 0.806,
      0.144,
      0.104,
      0.144,
    )
  }
  b.ball(gold, 0, 1.652, 0, 0.077)
  for (let side of [-1, 1]) {
    b.box(white, side * 0.457, 0.128, 0.436, 0.49, 0.101, 0.932)
    b.box(col, side * 0.457, 0.19, 0.436, 0.37, 0.056, 0.834)
    b.box(col, side * 0.457, 0.353, -0.084, 0.416, 0.081, 0.603, 0, 0.98)
  }
}

function chalet(b: Model, roof: string) {
  b.box('#625458', 0, 0.026, 0, 3.126, 0.5, 2.185)
  for (let i = 0; i < 16; i++) {
    const w = Math.min(3.038, 3.02 - (i - 8) * 0.363)
    b.box(i % 2 ? '#9b4628' : '#b36236', 0, 0.314 + i * 0.193, 0, w, 0.192, 2.114)
  }
  for (let s of [-1, 1]) {
    const tilt = s * 0.79
    b.box(roof, s * 0.885, 2.376, 0, 2.76, 0.247, 2.852, 0, 0, -tilt)
    b.box(ice, s * 0.87, 2.57, 0, 2.645, 0.193, 2.931, 0, 0, -tilt)
    for (let i = 0; i < 11; i++) {
      b.ball(ice, s * 1.737, 1.658, (i - 5) * 0.251, 0.182, 0.128, 0.203)
      b.ball(ice, s * i * 0.168, 3.409 - i * 0.171, 1.406, 0.147, 0.154, 0.143)
    }
    b.window(s * 0.885, 0.963, 1.064, 0.552, 0.602, cream)
  }
  b.box(wood, 0, 0.802, 1.105, 0.671, 1.26, 0.105)
  b.arch(0, 0.438, 1.153, 0.404, 0.521, dark)
  b.window(0, 2.346, 1.081, 0.621, 0.619, red)
  b.box(wood, 0, 1.874, 1.27, 2.085, 0.106, 0.54)
  b.box(red, 0, 2.235, 1.529, 2.048, 0.086, 0.093)
  for (let i = -5; i <= 5; i++) b.box(wood, i * 0.195, 2.053, 1.517, 0.06, 0.33, 0.054)
  b.box('#9b4a3c', 0.972, 2.915, -0.49, 0.409, 1.394, 0.435)
  b.box(ice, 0.972, 3.63, -0.49, 0.502, 0.123, 0.515)
  b.box(dark, 0.972, 3.703, -0.49, 0.321, 0.025, 0.278)
}
function snowman(b: Model) {
  b.ball(white, 0, 0.363, 0, 0.447)
  b.ball(white, 0, 0.934, 0, 0.337)
  b.cyl(red, 0, 0.666, 0, 0.32, 0.151)
  b.box(red, 0.168, 0.543, 0.333, 0.161, 0.378, 0.081)
  b.cyl(blue, 0, 1.218, 0, 0.401, 0.076)
  b.cyl(blue, 0, 1.372, 0, 0.245, 0.31)
  b.cyl(red, 0, 1.29, 0, 0.25, 0.074)
  for (const i of [-1, 1]) {
    b.ball(dark, i * 0.124, 1, 0.294, 0.037)
    b.beam([i * 0.334, 0.512, 0], [i * 0.736, 0.771, 0], 0.06, wood, true)
  }
  b.put('cone', '#f77623', 0, 0.933, 0.404, 0.078, 0.297, 0.073, 0, spin)
}
function facets(b: Model, vertices: number[], col: Paint) {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.computeVertexNormals()
  b.add(g, new T.Matrix4(), col)
}
function pinnacle(b: Model, w: number, h: number) {
  const rnd = random(Math.round(100 * h))
  const n = 13
  const profile = Array.from({ length: n }, (_, i) => ({
    a: (i * TAU) / n,
    w: w * (0.88 + 0.264 * rnd()),
    snow: 0.538 + 0.232 * rnd(),
  }))
  function pt(i: number, k: number) {
    const u = profile[i % n],
      f = [-0.24, 0.211, 0.427, u.snow, 0.867, 1][k]
    const rad = (1 - f) * u.w * ((i % n) % 2 ? 0.83 : 1)
    return [rad * Math.sin(u.a) + w * f * 0.157, h * f, rad * Math.cos(u.a) + w * f * 0.071]
  }
  for (let i = 0; i < n; i++)
    for (let k = 0; k < 5; k++) {
      const a = pt(i, k),
        b0 = pt(i + 1, k),
        c = pt(i, k + 1),
        d = pt(i + 1, k + 1)
      facets(
        b,
        [...a, ...b0, ...c, ...c, ...b0, ...d],
        tint(['#575976', '#78799a', '#8493ad', '#eaf5fe', '#ffffff'][k], 0.93 + 0.126 * rnd()),
      )
    }
}
function cupola(b: Model, x: number, y: number, r: number, c: string) {
  b.cyl(cream, x, y, 0, r, 0.222, r, 24)
  b.cyl(gold, x, y + 0.14, 0, r * 1.023, 0.074, r * 1.023, 24)
  b.put(dome, c, x, y + 0.165, 0, r, r * 1.16, r)
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16
    b.put(
      'blob',
      tint(c, i % 2 ? 1.13 : 0.9),
      x + r * 0.62 * Math.sin(a),
      y + 0.165 + r * 0.65,
      0.62 * r * Math.cos(a),
      r * 0.122,
      r * 0.679,
      r * 0.224,
      a,
      -0.74,
    )
  }
  b.finial(y + r * 1.14, x)
}
function palace(b: Model) {
  b.box('#edaa5b', 0, 1.056, 0, 3.51, 2.294, 2.407)
  b.box(cream, 0, 2.118, 0, 3.669, 0.226, 2.531)
  b.box(jade, 0, 1.94, 0, 3.54, 0.088, 2.478)
  b.box(cream, 0, 1.208, 1.24, 1.253, 2.498, 0.276)
  b.arch(0, 0.063, 1.408, 0.935, 1.279, blue)
  b.arch(0, 0.053, 1.455, 0.708, 1.162, jade)
  for (const s of [-1, 1]) {
    b.arch(s * 1.125, 0.651, 1.227, 0.516, 0.574, cream)
    b.arch(s * 1.125, 0.711, 1.287, 0.373, 0.47, blue)
    for (let i = -1; i <= 1; i++) b.box('#af643c', s * 1.741, 1.032, i * 0.711, 0.102, 0.918, 0.335)
    b.cyl(cream, s * 1.614, 1.101, 1.136, 0.129, 2.41)
    b.ball(gold, s * 1.614, 2.344, 1.136, 0.159)
    cupola(b, s * 1.404, 2.295, 0.452, '#eb7033')
  }
  cupola(b, 0, 2.354, 1.099, '#10ada9')
}
function spire(b: Model) {
  b.cyl('#db8843', 0, 1.577, 0, 0.79, 3.224, 0.526, 10)
  for (let i = 0; i < 3; i++) {
    const y = 0.234 + i * 1.465,
      r = 0.976 - i * 0.091
    b.cyl(cream, 0, y, 0, r, 0.208)
    b.cyl(jade, 0, y + 0.142, 0, r, 0.119)
    b.cyl(gold, 0, y + 0.233, 0, r * 0.98, 0.077)
    for (let j = 0; j < 10; j++) {
      const a = (TAU * j) / 10
      b.box(cream, Math.sin(a) * r * 0.918, y + 0.379, Math.cos(a) * r * 0.918, 0.125, 0.246, 0.115, a)
    }
  }
  b.cyl(cream, 0, 3.807, 0, 0.476, 0.871)
  for (let i = 0; i < 3; i++) b.arch(0, 0.558 + i * 1.472, 0.745 - i * 0.123, 0.247, 0.551, blue)
  cupola(b, 0, 4.145, 0.61, jade)
}
function market(b: Model) {
  b.box('#cd7747', 0, 0.832, 0, 2.96, 1.789, 1.82)
  b.box('#f9c471', 0, 1.726, 0, 3.167, 0.25, 2.015)
  for (let j = -4; j <= 4; j++) {
    b.box('#fcbe69', j * 0.336, 1.946, 0.92, 0.175, 0.34, 0.19)
    const c = j % 2 ? '#c73c59' : '#ffa82b'
    b.box(c, j * 0.361, 1.527, 1.153, 0.362, 0.12, 1.135, 0, 0.29)
    b.box(c, j * 0.361, 1.259, 1.679, 0.361, 0.237, 0.073)
  }
  for (let j = -2; j <= 2; j++) {
    b.cyl(wood, j * 0.51, 0.259, 1.202, 0.239, 0.543, 0.245)
    b.cyl(gold, j * 0.51, 0.506, 1.202, 0.25, 0.052)
    b.ball(
      ['#db3729', '#ffb900', '#aa3763', '#e65414', '#9bbc43'][j + 2],
      j * 0.51,
      0.528,
      1.202,
      0.218,
      0.204,
      0.221,
    )
  }
  for (let s of [-1, 1]) b.cyl(wood, s * 1.525, 0.683, 1.61, 0.053, 1.454)
}
function observatory(b: Model) {
  b.cyl('#5957a5', 0, 1.184, 0, 1.492, 2.486, 1.312, 20)
  for (const h of [0.164, 1.99, 2.344]) {
    b.cyl('#372e68', 0, h, 0, 1.583, 0.208, 1.584, 24)
    b.cyl(gold, 0, h + 0.112, 0, 1.57, 0.048, 1.57, 24)
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12,
      x = Math.sin(a),
      z = Math.cos(a)
    b.box('#352a66', x * 1.42, 1.15, z * 1.42, 0.393, 1.069, 0.133, a)
    b.box('#ffcb6a', x * 1.48, 1.15, z * 1.48, 0.272, 0.879, 0.085, a)
    b.box(wood, x * 1.53, 1.15, z * 1.53, 0.042, 0.882, 0.042, a)
  }
  b.put(dome, '#41529b', 0, 2.46, 0, 1.507, 1.511, 1.507)
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12
    for (let i = 0; i < 7; i++) {
      const point = (k: number): XYZ => [
        Math.sin(a) * 1.51 * Math.cos((k * spin) / 7),
        2.46 + 1.516 * Math.sin((k * spin) / 7),
        Math.cos(a) * 1.51 * Math.cos((k * spin) / 7),
      ]
      b.beam(point(i), point(i + 1), 0.044, gold, true)
    }
  }
  b.finial(3.958)
  b.arch(0, 0.126, 1.529, 0.837, 0.948, gold)
  b.arch(0, 0.125, 1.586, 0.666, 0.862, '#3f2a59')
  const tilt = 1.003,
    yaw = -0.89
  const tube = (at: number, r: number, l: number, c: string) => {
    b.put(
      'tube',
      c,
      at * Math.sin(tilt) * Math.sin(yaw),
      2.61 + at * Math.cos(tilt),
      at * Math.sin(tilt) * Math.cos(yaw),
      r,
      l,
      r,
      yaw,
      tilt,
    )
  }
  tube(1.893, 0.361, 1.502, '#242152')
  tube(1.486, 0.421, 0.38, '#cf752f')
  tube(2.514, 0.452, 0.377, gold)
  tube(2.713, 0.395, 0.036, blue)
  tube(2.751, 0.322, 0.042, '#52dbea')
}
function magicHouse(b: Model) {
  b.cyl('#e3ab86', 0, 0.88, 0, 1.16, 1.937, 1.032)
  for (let i = -1; i <= 1; i++) b.window(i * 0.898, 0.931, i ? 0.675 : 1.116, 0.429, 0.579, '#673755')
  b.arch(0, 0, 1.164, 0.647, 0.979, '#604074')
  for (let j = 0; j < 6; j++) {
    const r = 1.597 - j * 0.244
    b.cyl(j % 2 ? '#423178' : '#5f48a3', j * j * 0.018, 1.92 + j * 0.355, 0, r, 0.539, r * 0.58, 16)
    b.cyl(j === 0 ? gold : '#9872c8', j * j * 0.018, 1.679 + j * 0.355, 0, r, 0.069, r, 16)
  }
  b.finial(3.941, 0.513)
}
function mushroom(b: Model, x: number, y: number, z: number, r: number, c: string) {
  b.cyl(cream, x, y + 0.569 * r, z, 0.385 * r, 1.23 * r, 0.229 * r)
  b.put(dome, c, x, y + r, z, r, 0.972 * r, r)
  b.cyl('#ffd8aa', x, y + r, z, 0.942 * r, 0.129 * r)
  for (let i = 0; i < 7; i++) {
    const a = (TAU * i) / 7
    b.ball(cream, x + 0.825 * r * Math.sin(a), y + r * 1.523, z + 0.825 * r * Math.cos(a), 0.141 * r)
  }
  b.ball(cream, x, y + r * 1.922, z, 0.211 * r, 0.092 * r, 0.211 * r)
}
function crystal(b: Model, x: number, y: number, z: number, r: number) {
  for (let i = -1; i <= 1; i++) {
    const c = ['#9d75ff', '#66ebf9', '#ee95ff'][i + 1],
      h = i === 0 ? r : r * 0.586
    b.put(
      frustum(0.153 * r, 0.192 * r, 5),
      c,
      x + i * r * 0.21,
      y + h * 0.415,
      z,
      1,
      h * 0.89,
      1,
      0,
      0,
      -i * 0.29,
      0.52,
    )
    b.put(frustum(0, 0.153 * r, 5), c, x + i * r * 0.318, y + h * 0.98, z, 1, h * 0.305, 1, 0, 0, -i * 0.29)
  }
}

export function destination(id: number) {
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
  function movable(m: Model, step: (o: T.Mesh, t: number) => void) {
    const o = m.mesh()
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
  if (id === 1) {
    place(-3.29, -2.841, 0.19, 0.936, temple)
    place(2.64, -3.12, -0.22, 1.177, torii)
    place(4.908, 0.132, -0.49, 1, teaHouse)
    pond()
    grove([
      [-6.53, -1.583, 2.77],
      [-5.427, -2.849, 2.456],
      [-1.606, -4.119, 2.94],
      [0.195, -3.528, 2.292],
      [4.713, -3.385, 3.257],
      [6.39, -1.793, 2.489],
      [7.122, 0.99, 2.47],
      [-6.712, 1.959, 1.775],
      [5.386, 3.224, 1.652],
    ])
    for (let i = -6; i <= 6; i++) {
      const k = i * 0.127
      landscape.box('#b84127', -4.14, 0.24 + 1.559 - 0.392 * k * k, 1.71 + k, 0.821, 0.137, 0.138)

      for (let s of [-1, 1]) {
        landscape.box(red, -4.14 + s * 0.397, 2.119 - 0.392 * k * k, 1.71 + k, 0.076, 0.075, 0.162)
        if (i % 3 === 0) landscape.cyl(red, -4.14 + s * 0.397, 1.936 - 0.392 * k * k, 1.71 + k, 0.048, 0.479)
      }
    }
    for (const [x, z] of [
      [-5.22, -0.86],
      [-1.82, -1.58],
      [0.59, 0.396],
      [3.209, 2.787],
      [-1.421, 4.07],
      [5.74, 2.157],
    ]) {
      const y = ground(x, z)
      landscape.cyl('#777374', x, y + 0.266, z, 0.091, 0.616, 0.091, 6)
      landscape.cyl('#777374', x, y + 0.589, z, 0.189, 0.106)
      lights.box('#ffd393', x, y + 0.77, z, 0.219, 0.31, 0.217)
      landscape.cyl(blue, x, y + 0.988, z, 0.351, 0.245, 0.052, 4)
    }
    const petals = new Model(),
      heights: number[] = []
    for (let i = 0; i < 165; i++) {
      const y = r() * 8
      petals.put('detail', '#ffafd3', r() * 17 - 8.5, y, r() * 10 - 5, 0.054, 0.014, 0.031, r() * 6, r() * 6)
      while (heights.length < petals.p.length / 3) heights.push(y)
    }
    const drift = petals.mesh()
    drift.castShadow = false
    drift.geometry.setAttribute('originY', new T.Float32BufferAttribute(heights, 1))
    drift.material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = sunMix.time
      shader.vertexShader =
        'attribute float originY; uniform float uTime;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
   transformed.y=position.y-originY+mod(originY-uTime*.66,8.);
   transformed.x+=.6*sin(transformed.y*1.7+position.z)+.49*cos(uTime+position.z);`,
        )
    }
    group.add(drift)
  } else if (id === 2) {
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
  } else if (id === 3) {
    for (const [x, z, h, w] of [
      [-3.98, -3.117, 4.21, 2.148],
      [-1.594, -3.757, 3.126, 1.49],
      [-5.917, -2.113, 2.661, 1.332],
      [5.425, -2.751, 2.98, 1.689],
    ]) {
      place(x, z, r(), 1, (b) => pinnacle(b, w, h))
    }
    place(2.119, -3.23, -0.266, 1, (b) => chalet(b, red))
    place(4.963, 0.387, -0.47, 0.828, (b) => chalet(b, blue))
    chimneys.push(v(3.18, 5.118, -3.39), v(5.865, 4.069, 0.393))
    pond(true)
    grove([
      [-7.153, -0.26, 2.626],
      [-6.179, -1.121, 2.24],
      [-5.515, -1.29, 1.563],
      [-2.367, -1.653, 1.788],
      [-0.697, -2.634, 2.194],
      [0.042, -2.949, 2.573],
      [4.164, -2.43, 2.214],
      [6.732, -1.488, 2.834],
      [7.06, -0.23, 1.852],
      [6.744, 1.357, 2.32],
      [5.282, 3.02, 1.817],
      [-6.693, 1.669, 1.869],
      [-5.447, 3.218, 1.297],
    ])
    place(0.443, 0.436, -0.33, 0.79, snowman)

    for (const [x, z] of [
      [-3.68, 4.19],
      [2.932, 4.04],
      [-5.791, 2.625],
    ]) {
      const y = ground(x, z)
      for (let j = 0; j < 3; j++)
        landscape.ball(ice, x + j * 0.211, y + 0.065, z + r() * 0.217, 0.246, 0.14, 0.192)
    }
    const a = v(-6.07, 4.668, -0.844),
      b = v(0.048, 3.899, -1.922)
    for (const pt of [a, b]) {
      landscape.cyl(blue, pt.x, pt.y - 1.62, pt.z, 0.073, 3.26)
      landscape.box(blue, pt.x, pt.y, pt.z, 0.18, 0.18, 0.86)
    }
    for (const i of [-1, 1]) {
      landscape.beam([a.x, a.y, a.z + i * 0.34], [b.x, b.y, b.z + i * 0.34], 0.027, blue)
      const car = new Model()
      car.cyl(blue, 0, -0.194, 0, 0.036, 0.398)
      car.box(i > 0 ? red : gold, 0, -0.689, 0, 0.765, 0.689, 0.584)
      car.box(blue, 0, -0.65, 0, 0.779, 0.35, 0.607)
      car.box(white, 0, -0.332, 0, 0.807, 0.099, 0.612)
      car.box(cream, 0, -0.626, 0.309, 0.041, 0.354, 0.026)
      movable(car, (o, t) => {
        o.position.lerpVectors(a, b, 0.5 + i * 0.44 * Math.sin(0.335 * t))
        o.position.z += i * 0.34
      })
    }
  } else if (id === 4) {
    place(-3.445, -2.665, 0.31, 0.969, spire)
    place(2.016, -3.25, -0.246, 1, palace)
    place(4.961, 0.129, -0.561, 0.993, market)
    pond()
    grove([
      [-6.942, -0.616, 3.236],
      [-5.508, -2.154, 2.127],
      [-1.24, -3.051, 2.572],
      [4.921, -2.559, 2.86],
      [6.724, -1.054, 3.327],
      [6.732, 1.599, 2.26],
      [-6.153, 1.584, 1.91],
    ])
    for (const [x, z] of [
      [-5.951, -2.188],
      [-1.064, -4.241],
      [5.644, -2.826],
    ]) {
      const y = ground(x, z)
      for (let i = 0; i < 5; i++)
        landscape.box(
          i % 2 ? '#d56839' : '#e4824b',
          x,
          y + i * 0.476,
          z,
          1.82 - i * 0.242,
          0.611,
          1.752 - i * 0.201,
          0.15,
        )
    }

    for (const [x, z] of [
      [-5.76, 2.86],
      [0.564, 0.434],
      [4.756, 3.063],
      [-2.65, 4.19],
      [-6.99, 1.029],
    ]) {
      const y = ground(x, z),
        s = r() * 0.29 + 0.68
      landscape.cyl('#438559', x, y + s * 0.456, z, 0.144, s)
      landscape.ball('#438559', x, y + s * 0.956, z, 0.144)
      for (let i of [-1, 1]) {
        landscape.beam([x, y + s * 0.261, z], [x + i * 0.229, y + s * 0.476, z], 0.145, '#397b50', true)
        landscape.cyl('#397b50', x + i * 0.229, y + s * 0.594, z, 0.076, 0.298)
        landscape.ball('#f8476a', x + i * 0.229, y + s * 0.784, z, 0.066)
      }
    }

    for (const x of [-1.87, 4.046]) {
      const y = ground(x, -1.94)
      landscape.cyl(wood, x, (4.32 + y) / 2, -1.94, 0.054, 4.32 - y)
      landscape.ball(gold, x, 4.32, -1.94, 0.102)
    }
    for (let i = 0; i < 12; i++) {
      const x = -1.87 + i * 0.493,
        y = 3.828 + 0.013 * (i - 5) ** 2
      landscape.beam([x, y, -1.94], [x + 0.493, 3.828 + 0.013 * (i - 4) ** 2, -1.94], 0.036, wood)
      landscape.put('cone', [jade, red, gold][i % 3], x, y - 0.18, -1.94, 0.165, 0.362, 0.039, 0, 0, Math.PI)
    }
  } else {
    place(-3.28, -2.758, 0.185, 0.993, observatory)
    place(4.745, 0.179, -0.43, 0.934, magicHouse)
    grove([
      [-6.336, -1.066, 2.372],
      [-5.456, -2.736, 3.137],
      [-1.549, -3.615, 2.127],
      [4.827, -2.958, 2.778],
      [6.139, -1.593, 2.38],
      [6.884, 1.123, 2.087],
      [-6.186, 1.456, 1.545],
    ])
    for (let i = 0; i < 26; i++) {
      const x = -5.66 + r() * 3.311,
        z = 1.42 + r() * 1.264
      crystal(landscape, x, ground(x, z), z, 0.34 + r() * 0.878)
    }
    for (const [x, z, h] of [
      [-5.02, 1.78, 0.896],
      [3.876, -2.514, 1.12],
      [-5.678, 2.551, 0.686],
      [5.11, 2.858, 0.642],
      [0.435, 0.485, 0.512],
      [-1.38, 4.446, 0.45],
    ])
      mushroom(landscape, x, ground(x, z), z, h, '#e44575')
    landscape.cyl('#544084', 1.883, 1.674, -3.227, 1.324, 0.472, 1.15)
    landscape.cyl(gold, 1.883, 1.913, -3.227, 1.189, 0.085)
    landscape.cyl(blue, 1.883, 2.24, -3.227, 0.232, 0.708)

    for (let j = 0; j < 14; j++) {
      const a = (TAU * j) / 14,
        x = 1.883 + Math.cos(a) * 1.084,
        z = -3.227 + Math.sin(a) * 1.084
      landscape.cyl('#493a79', x, 2.049, z, 0.073, 0.27)
      lights.ball('#ffdf84', x, 2.212, z, 0.095)
    }
    const planet = new Model()
    planet.ball('#4656c8', 0, 0, 0, 0.938)
    planet.ring(gold, 0, 0, 0, 1.464, spin)
    planet.ring('#fab448', 0, 0, 0, 1.635, 0.3)
    planet.ring('#ffe7ab', 0, 0, 0, 1.254, 0.26, 1.192)
    planet.ball('#ffcf50', 1.459, 0, 0, 0.239)
    planet.ball('#ff8766', -1.458, 0, 0, 0.169)
    for (let k = 0; k < 20; k++)
      planet.ball(gold, 0.938 * Math.cos((k * TAU) / 20), 0, 0.938 * Math.sin((k * TAU) / 20), 0.034)
    movable(planet, (o, t) => {
      o.position.set(1.883, 3.998 + 0.135 * Math.sin(t), -3.227)
      o.rotation.set(0.27, t * 0.283, 0.366)
    })
  }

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
