import { islandLayout, type Layout } from './layout'
import * as T from 'three'
import { rand, random, TAU, pick, smooth, tint, Batch, frosted, type Point } from './base'

export const dock = { x: 0.26, z: 5.24, y: 0.64, rot: -0.42 }
export function radius(a: number) {
  return (
    1 +
    0.038 * Math.cos(3 * a + 0.36) +
    0.047 * Math.sin(5 * a - 0.57) +
    0.018 * Math.cos(9 * a) +
    0.014 * Math.sin(13 * a + 0.1) +
    0.008 * Math.cos(a * 21)
  )
}
export function coast(a: number, f = 1): Point {
  const r = radius(a) * f
  return [8.52 * Math.cos(a) * r, 5.85 * Math.sin(a) * r]
}
export function radial(x: number, z: number) {
  return Math.hypot(x / 8.52, z / 5.85) / radius(Math.atan2(z / 5.85, x / 8.52))
}
export function beach(x: number, z: number) {
  return (1 - smooth(1.25, 4.1, Math.abs(x - 0.6))) * smooth(2.3, 4.86, z)
}
export function ground(x: number, z: number, layout?: Layout) {
  const west = 1 - smooth(1.6, 5.45, Math.hypot((x + 3.45) * 0.82, z + 2.86))
  const back = 1 - smooth(-2.2, 2.6, z)
  const undulate = 0.05 * Math.sin(1.3 * x + 0.6 * z) + 0.045 * Math.sin(0.63 * x - 1.42 * z)
  let h = 0.91 + 0.51 * back + 0.54 * west + undulate
  h = T.MathUtils.lerp(h, 1.94, 1 - smooth(1.22, 2.35, Math.hypot(x + 3.35, z + 2.62)))
  h = T.MathUtils.lerp(h, 1.44, 1 - smooth(1.8, 2.68, Math.hypot(x - 2.1, (z + 3.18) * 1.25)))
  h = T.MathUtils.lerp(h, 1.08, 1 - smooth(1.77, 2.5, Math.hypot(x - 4.72, (z - 0.42) * 1.16)))
  return (layout?.elevation(x, z) ?? 0) + T.MathUtils.lerp(h, 0.65 - 0.22 * (z - 4.9), beach(x, z))
}
export const buildings = [
  { kind: 'mill', x: -3.35, z: -2.62, rot: 0.29 },
  { kind: 'farm', x: 2.1, z: -3.18, rot: -0.31 },
  { kind: 'bakery', x: 4.72, z: 0.42, rot: -0.53 },
] as const
export const lanes: [number, Point[]][] = [
  [
    1.32,
    [
      [0.15, 5.6],
      [0.51, 4.66],
      [0.12, 3.54],
      [-0.73, 2.26],
      [-0.89, 0.8],
      [-1.28, -0.35],
      [-2.8, -1.04],
      [-3.14, -1.93],
    ],
  ],
  [
    1.12,
    [
      [-1.48, -0.52],
      [-0.19, -0.46],
      [0.92, -0.9],
      [1.84, -2.36],
    ],
  ],
  [
    1.28,
    [
      [-0.7, 1.72],
      [0.6, 1.9],
      [1.67, 1.41],
      [2.98, 1.27],
      [3.84, 1.12],
    ],
  ],
  [
    0.99,
    [
      [0.49, 4.31],
      [1.9, 3.6],
      [3.68, 3.23],
      [4.42, 2.31],
    ],
  ],
  [
    0.84,
    [
      [-2.22, -0.83],
      [-3.55, -0.56],
      [-5.19, 0.03],
      [-6.74, 0.44],
    ],
  ],
  [
    0.84,
    [
      [-0.66, 2.47],
      [-1.94, 3.1],
      [-3.68, 3.7],
      [-4.7, 3.47],
    ],
  ],
  [
    0.86,
    [
      [1.55, 1.55],
      [1.8, 0.33],
      [1.17, -1.34],
    ],
  ],
  [
    0.84,
    [
      [-0.34, -0.67],
      [-0.92, -1.74],
      [-0.46, -3.3],
    ],
  ],
]
export const islandLanes = (layout: Layout): typeof lanes => [...lanes, [0.69, layout.trail]]
const routes = (layout: Layout) =>
  islandLanes(layout).map(([w, pts]) => ({
    w,
    pts: new T.SplineCurve(pts.map(layout.route).map(([x, z]) => new T.Vector2(x, z))).getPoints(48),
  }))
const curves = routes(islandLayout(0))
export function isPath(x: number, z: number, pad = 0, paths = curves) {
  return paths.some(({ pts, w }) => pts.some((p) => (p.x - x) ** 2 + (p.y - z) ** 2 < (w * 0.53 + pad) ** 2))
}

export { routes }
function paint(id: number, layout: Layout) {
  const curves = routes(layout)
  const groundColors = [
    '#a1bd50',
    '#79b75b',
    '#f4cd81',
    '#eaf7ff',
    '#e59c5b',
    '#6888b5',
    '#414369',
    '#92b771',
    '#b57949',
    '#95dcbe',
    '#50965a',
    '#9392a4',
    '#459da3',
  ]
  const laneColors = [
    '#f3ca79',
    '#edc99f',
    '#ffe4aa',
    '#b7dafa',
    '#ffc777',
    '#b5a4ce',
    '#807cb7',
    '#c0c2ad',
    '#dfb67a',
    '#ffe9bd',
    '#d9ac62',
    '#cccadd',
    '#9bdbce',
  ]
  const base = groundColors[id]
  const r = random(1273)
  const canvas = document.createElement('canvas'),
    s = (canvas.width = canvas.height = id ? 896 : 1536)
  const c = canvas.getContext('2d')!
  c.scale(s / 20, s / 20)
  c.translate(10, 10)
  c.fillStyle = base
  c.fillRect(-10, -10, 20, 20)
  function spot(x: number, z: number, rad: number, color: string) {
    const g = c.createRadialGradient(x, z, 0, x, z, rad)
    g.addColorStop(0, color)
    g.addColorStop(1, color + '00')
    c.fillStyle = g
    c.fillRect(x - rad, z - rad, 2 * rad, 2 * rad)
  }
  for (let i = 0; i < 420; i++) {
    spot(
      18 * r() - 9,
      13 * r() - 6.5,
      r() * 1.7 + 0.3,
      id
        ? '#' + tint(base, 0.83 + r() * 0.33).getHexString()
        : ['#86b34a', '#b5ca53', '#7bad45', '#c4cd59', '#91b845'][i % 5],
    )
  }
  for (const [x, z] of [
    [-5, -2],
    [4, -3],
    [6, 0],
    [-7, 0.7],
    [1.7, 4.7],
    [-3, 4],
  ])
    spot(x, z, 2.5, id ? base : '#709e49')
  if (id !== 3 && id !== 5) spot(0.6, 6.1, 3.85, '#f9d680')
  if (id !== 3 && id !== 5) spot(0.15, 5.35, 2.1, '#ffde87')
  for (let i = 0; i < (id ? 6700 : 19000); i++) {
    c.fillStyle = r() < 0.5 ? '#edf55d35' : '#53691e15'
    c.beginPath()
    c.ellipse(18 * r() - 9, 13 * r() - 6.5, r() * 0.057 + 0.007, r() * 0.031 + 0.006, r(), 0, TAU)
    c.fill()
  }
  // Rounded paths share their center lines with the walkers.
  for (let t = 0; t < 3; t++)
    for (const { w, pts } of curves) {
      c.fillStyle = id
        ? '#' + tint(laneColors[id], [0.74, 0.884, 1][t]).getHexString()
        : ['#a38c43a3', '#e5b35d', '#f3ca79'][t]
      pts.forEach(({ x, y }, i) => {
        const radius = w * (0.5 + 0.035 * Math.sin(i * 0.39) + r() * 0.055 + (1 - t) * 0.061)
        c.beginPath()
        c.arc(x, y, radius, 0, TAU)
        c.fill()
      })
    }
  for (const { w, pts } of curves)
    for (let i = 0; i < 430; i++) {
      const { x, y } = pts[Math.floor(r() * pts.length)]
      const a = TAU * r(),
        d = r() * w * 0.69
      c.fillStyle = ['#ffe9a8a6', '#a577372f', '#fff4b152', '#df9c4c67'][i % 4]
      c.beginPath()
      c.ellipse(
        x + d * Math.cos(a),
        y + d * Math.sin(a),
        0.008 + r() ** 3 * 0.068,
        0.007 + r() ** 3 * 0.046,
        r() * TAU,
        0,
        TAU,
      )
      c.fill()
    }
  if (!id)
    for (const { x, z, kind } of buildings) {
      spot(x, z, kind === 'mill' ? 2.27 : 2.89, '#6d5129')
      spot(x, z, kind === 'mill' ? 1.96 : 2.53, '#754321')
    }
  for (const [x, z, rad] of shadeSpots)
    spot(x, z, rad, ['#4a552b', '#49572b', '#bd783c', '#96afce', '#b55226', '#384183'][id % 6])
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
export const shadeSpots: number[][] = []
export function coastX(x: number, z: number, id: number, layout = islandLayout(id)) {
  const [offset, width, taper] = layout.shape
  const dx = offset * Math.cos(z * 0.92) + x * (width - 1 + taper * Math.sin(z * 0.75))
  return x + dx * smooth(3, 7.5, Math.abs(x))
}
export function makeGround(id = 0, layout = islandLayout(id)) {
  const g = new T.Group()
  const res = 196,
    sides = 48
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  for (let i = 0; i <= sides; i++) {
    const f = i === sides - 1 ? 0.987 : i / sides
    for (let k = 0; k < res; k++) {
      const a = (TAU * k) / res,
        [x, z] = coast(a, f)
      const y = ground(x, z, layout) - 0.098 * smooth(0.979, 1, f)
      pos.push(x, y, z)
      uv.push(x / 20 + 0.5, 0.5 - z / 20)
      if (i) {
        const p = (i - 1) * res + k,
          q = (i - 1) * res + ((k + 1) % res)
        idx.push(p, q, p + res, q, q + res, p + res)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const floor = new T.Mesh(geo, new T.MeshStandardMaterial({ map: paint(id, layout), roughness: 1 }))
  floor.receiveShadow = true
  g.add(frosted(floor, 0.85))

  const b = new Batch()
  for (let i = 0; i < res; i++) {
    const a = (i * TAU) / res,
      a2 = ((i + 1) * TAU) / res
    const [x, z] = coast(a),
      [x2, z2] = coast(a2)
    const sand = beach(x, z)
    const ledge = ground(x, z, layout) - 0.098,
      next = ground(x2, z2, layout) - 0.098
    function edge(w: number, offset: number, level: number) {
      return [
        [x * w, offset + ledge * level, z * w],
        [x2 * w, offset + next * level, z2 * w],
      ]
    }
    const levels = [
      edge(1, 0, 1),
      edge(1.003, -0.12, 0.99),
      edge(1.002, -0.16, 0.98),
      edge(1.023 + rand() * 0.015, 0.005, 0.35),
      edge(1.046 + sand * 0.11, -0.115, 0),
    ]
    const stone = pick(['#ae8058', '#be8f68', '#a57b58', '#b79067'])
    for (let k = 0; k < levels.length - 1; k++) {
      const [a, b0] = levels[k],
        [c, d] = levels[k + 1]
      const co = new T.Color(['#829f44', '#938341', stone, '#97755d'][k]).lerp(tint('#e9b86e'), sand)
      const tmp = new T.BufferGeometry()
      tmp.setAttribute('position', new T.Float32BufferAttribute([...a, ...b0, ...c, ...c, ...b0, ...d], 3))
      tmp.computeVertexNormals()
      b.add(tmp, new T.Matrix4(), co)
    }
  }
  const gray = ['#837f75', '#99958c', '#ad9f8c', '#9e9384', '#a29883', '#b2a898', '#797971']
  const stone = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    col: string,
    angle: number,
  ) => {
    b.put(
      Math.max(sx, sy, sz) < 0.32 ? 'detail' : 'rock',
      tint(col, 0.88 + 0.17 * rand()),
      x,
      y,
      z,
      sx,
      sy,
      sz,
      angle,
      rand() * 0.6,
      0.5 * rand() - 0.25,
      0.36,
    )
  }
  for (let i = 0; i < 86; i++) {
    const a = (TAU * (i + rand() * 0.56)) / 86,
      [x, z] = coast(a, 1.005 + rand() * 0.025)
    if (beach(x, z) > 0.68) continue
    const h = ground(x, z, layout),
      f = 0.79 + 0.35 * Math.sin(a * 7 + 1.6) + 0.28 * rand(),
      ang = -a
    const w = rand() * 0.22 + 0.48
    stone(x, h * 0.32, z, f * 0.63, h * (rand() * 0.23 + 0.4), w, pick(gray), ang)
    if (rand() > 0.16)
      stone(
        x * 1.044,
        h * 0.13,
        z * 1.044,
        f * 0.44,
        h * (0.18 + rand() * 0.35),
        rand() * 0.35 + 0.23,
        pick(gray),
        ang,
      )
    for (let k = 0; k < 3; k++) {
      const [xx, zz] = coast(a + 0.1 * rand(), 1.049 + 0.096 * rand())
      const s = 0.044 + rand() ** 2 * 0.27
      stone(xx, 0.022, zz, s, s * (0.42 + 0.71 * rand()), s * 0.85, pick(gray), rand() * 6)
    }
  }
  for (const [x, z, w] of [
    [-7.45, 4.12, 0.51],
    [-9.82, -0.76, 0.46],
    [8.46, 3.46, 0.38],
    [7.09, 4.44, 0.24],
    [9.43, -2.44, 0.67],
    [4.08, 6.34, 0.33],
    [-4.33, 6.2, 0.22],
  ]) {
    stone(x, 0.1, z, w, w * 0.81, w * 0.73, pick(gray), rand() * 5)
    stone(x - w, 0.025, z + w * 0.33, w * 0.53, w * 0.38, w * 0.47, pick(gray), rand() * 5)
  }
  for (let i = 0; i < 115; i++) {
    const x = rand() * 4.6 - 1.99,
      z = 5.1 + rand() * 1.5
    if (radial(x, z) > 1.115 || Math.abs(x - 0.16) < 0.73) continue
    const s = 0.025 + rand() ** 4 * 0.112
    const y =
      radial(x, z) < 0.99
        ? ground(x, z, layout)
        : Math.max(0, ground(x, z, layout) - 0.1 - (radial(x, z) - 1) * 2.8)
    stone(x, y, z, s, s * 0.57, s * 0.8, pick(['#eac182', '#ffe4a6', '#fff0d3', '#bc9160']), rand() * 5)
  }

  const rocks = b.mesh()
  ;(rocks.material as T.MeshStandardMaterial).color.set(
    ['#ffffff', '#d6e0e9', '#ffdeac', '#bfdffa', '#ffad75', '#b9acff'][id % 6],
  )
  g.add(frosted(rocks, 0.65))
  if (id || layout.shape[1] !== 1) {
    for (const part of [floor, rocks]) {
      const attr = part.geometry.attributes.position
      for (let i = 0; i < attr.count; i++) {
        attr.setX(i, coastX(attr.getX(i), attr.getZ(i), id, layout))
      }
      part.geometry.computeVertexNormals()
    }
  }
  return g
}
