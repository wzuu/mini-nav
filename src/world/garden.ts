import * as T from 'three'
import { Batch, TAU, pick, tint, rand, sunMix, frosted, type Point } from './base'
import { ground, radial, isPath, beach, shadeSpots, buildings } from './terrain'

const colors = ['#ed6b26', '#ffad14', '#a6c634', '#62a037', '#45843e', '#327859', '#216858', '#dd4024']
const trees: [number, number, number, number][] = [
  [-7.36, -0.52, 2.16, 4],
  [-6.33, -1.47, 3.26, 0],
  [-6.92, -2.16, 2.51, 5],
  [-5.69, -2.95, 2.1, 2],
  [-5.25, -3.39, 3.08, 6],
  [-4.67, -4.32, 2.04, 3],
  [-2.06, -4.49, 2.86, 5],
  [-1.42, -4.19, 1.66, 2],
  [-0.64, -4.8, 2.54, 1],
  [0.21, -4.61, 1.84, 0],
  [3.77, -4.24, 2.84, 6],
  [4.51, -3.52, 2.53, 5],
  [5.45, -2.74, 2.96, 1],
  [6.58, -1.78, 2.44, 7],
  [7.28, -0.55, 2.1, 5],
  [7.09, 0.24, 1.45, 3],
  [6.77, 1.58, 2.46, 2],
  [6.22, 2.54, 1.38, 1],
  [5.15, 3.33, 1.64, 4],
  [4.05, 4.26, 0.87, 0],
  [-6.91, 1.68, 1.46, 1],
  [-6.15, 2.58, 1.9, 3],
  [-5.28, 3.48, 1.62, 0],
  [-3.24, 4.62, 0.76, 2],
  [-1.99, 4.67, 0.96, 5],
  [-0.17, -2.3, 1.97, 0],
]
function tree(wood: Batch, leaves: Batch, x: number, z: number, h: number, i: number) {
  const y = ground(x, z),
    col = colors[i],
    s = h / 2.5
  const pine = i === 5 || i === 6
  shadeSpots.push([x, z, 0.56 * h])
  wood.put(
    new T.CylinderGeometry(0.047, 0.132, 0.66, 7),
    '#784124',
    x,
    y + h * 0.296,
    z,
    h * 0.57,
    h,
    h * 0.57,
    rand(),
    0.033,
    0.035,
    0.43,
  )
  if (pine) {
    for (let k = 0; k < 4; k++) {
      const w = (0.59 - k * 0.088) * s
      leaves.put(
        'cone',
        tint(col, 0.71 + 0.146 * k),
        x,
        y + h * (0.382 + k * 0.155),
        z,
        w,
        h * (0.42 - 0.028 * k),
        w,
        k * 1.6,
        0.02,
        -0.025,
        0.43,
      )
    }
  } else {
    const tall = rand() > 0.64
    for (let j = 0; j < 5; j++) {
      const a = j * 2.39 + h,
        dx = Math.sin(a),
        dz = Math.cos(a),
        end = s * (0.375 + rand() * 0.16)
      const trunkHeight = y + h * (0.25 + 0.06 * j)
      wood.beam(
        [x, trunkHeight, z],
        [x + dx * end, trunkHeight + 0.42 * s, z + dz * end],
        0.079 * s,
        '#7c4227',
        true,
      )
    }
    const p = tall ? 0.77 : 1
    leaves.put(
      'blob',
      col,
      x,
      y + h * 0.72,
      z,
      0.78 * s * p,
      h * 0.321,
      0.72 * s * p,
      rand() * 3,
      0.23,
      0,
      0.29,
    )
    for (let j = 0; j < 10; j++) {
      const a = j * 2.399,
        r = s * (0.52 + rand() * 0.172) * p * (j >= 6 ? 0.69 : 1)
      const cx = x + Math.sin(a) * r,
        cz = z + Math.cos(a) * r
      const cy = y + h * (0.534 + 0.05 * rand() + (j >= 6 ? 0.22 : 0))
      const size = (0.385 + 0.151 * rand()) * s * p
      const paint = tint(col, 0.79 + rand() * 0.32 + (j >= 6 ? 0.108 : 0))
      leaves.put(
        'blob',
        paint,
        cx,
        cy,
        cz,
        size,
        size * (tall ? 1.39 : 1.04),
        size,
        a,
        rand() * 0.53,
        rand() * 0.46,
        0.31,
      )
      if (j % 2 === 0)
        leaves.put(
          'rock',
          paint,
          cx + 0.27 * s * Math.sin(a),
          cy - 0.048 * h,
          cz + 0.24 * s * Math.cos(a),
          0.22 * s,
          0.25 * s,
          0.23 * s,
          rand(),
          rand(),
          0.2,
          0.26,
        )
    }
  }
}

function fence(b: Batch, nodes: Point[], height = 0.46) {
  const wood = ['#b67437', '#a36230', '#c48742']
  for (let n = 0; n < nodes.length; n++) {
    const [x, z] = nodes[n],
      y = ground(x, z)
    const h = height * (0.98 + rand() * 0.13),
      rot = rand() * 0.22
    b.put(
      'bevel',
      pick(wood),
      x,
      y + h * 0.41,
      z,
      0.135,
      h * 1.19,
      0.135,
      rot,
      0.027,
      rand() * 0.126 - 0.063,
      0.25,
    )
    b.put('box', '#f5bd71', x, y + h, z, 0.124, 0.014, 0.124, rot)
    if (!n) continue
    const [xp, zp] = nodes[n - 1]
    for (const level of [0.29, 0.742]) {
      b.beam(
        [xp, ground(xp, zp) + height * level, zp],
        [x, y + height * level, z],
        0.081,
        pick(wood),
        false,
        0.069,
      )
    }
  }
}
function wheat() {
  const b = new Batch()
  const head = new T.CylinderGeometry(0.54, 0.91, 1, 5, 1, false)
  const stalk = new T.CylinderGeometry(0.92, 1, 1, 4, 1, true)
  const lower = new T.InstancedMesh(stalk, new T.MeshStandardMaterial({ roughness: 0.92 }), 32 * 18)
  lower.receiveShadow = true
  const stem = new T.Object3D()
  const gold = ['#ffbd12', '#ffce21', '#ffde40', '#ffa811', '#ffce18', '#ffdb34']
  const barley = ['#dd840c', '#f09a0a', '#f7a912']
  for (let j = 0; j < 18; j++) {
    for (let i = 0; i < 32; i++) {
      const u = (i + rand() * 0.79) / 32,
        w = (j + rand() * 0.7) / 18
      const x = -6.46 + 4.19 * u + w * (1.82 - 1.08 * u)
      const z = 0.89 - 1.19 * u + w * (2.32 + 0.22 * u)
      const h = 0.425 + 0.088 * Math.cos(4 * x - 1.45 * z) + rand() * 0.14,
        y = ground(x, z)
      const a = 0.132 * rand() - 0.06,
        l = 0.19 * rand() - 0.095
      const id = j * 32 + i
      lower.setColorAt(id, new T.Color(pick(barley)))
      stem.position.set(x, y + h * 0.35, z)
      stem.scale.set(0.038, h * 0.9, 0.035)
      stem.rotation.set(a, rand(), l, 'YXZ')
      stem.updateMatrix()
      lower.setMatrixAt(id, stem.matrix)
      b.put(head, pick(gold), x, y + h * 0.88, z, 0.079, h * 0.49, 0.067, rand(), a, l, 0.22)
      b.put('detail', pick(gold), x + 0.003, y + h * 1.098, z, 0.051, 0.098, 0.048, rand(), a, l)
    }
  }
  const m = b.mesh()
  const mat = m.material as T.MeshStandardMaterial
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sunMix.time
    shader.uniforms.uSnow = sunMix.snow
    shader.vertexShader =
      'uniform float uTime;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      float wind=sin(3.35*position.x+1.79*position.z-uTime*2.07)+.6*sin(4.6*position.z+1.1*position.x-uTime*1.667);
      transformed.x+=.028*wind+.016;
      transformed.y+=.027*wind;
    `,
      )
    shader.fragmentShader =
      'uniform float uSnow;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.97,.85),uSnow*.56);`,
      )
  }
  m.castShadow = false
  return [m, lower]
}
function plants(b: Batch) {
  // At homepage scale these leaves and blossoms span only a few pixels.
  const leaf = new T.OctahedronGeometry()
  const stem = new T.CylinderGeometry(1, 1, 1, 4, 1, true)
  const flowers = ['#fff7dd', '#fff8e4', '#ffcb13', '#fc5321', '#fffaff', '#ffa62a']
  const greens = ['#69a433', '#86b035', '#549034', '#589444', '#84ae29', '#b2c638']
  function sprig(x: number, z: number, y: number, f: number, bloom = false) {
    const h = f * (0.074 + 0.15 * rand()),
      theta = TAU * rand()
    for (let j = 0; j < 3; j++) {
      const a = theta + j * 2.1
      b.put(
        leaf,
        pick(greens),
        x + Math.sin(a) * 0.047 * f,
        y + 0.35 * h,
        z + Math.cos(a) * 0.047 * f,
        0.04 * f,
        h * 0.615,
        0.038 * f,
        a,
        0.3 + rand() * 0.78,
        0,
        0.38,
      )
    }
    if (!bloom) return
    b.put(stem, '#749634', x, y + h * 0.5, z, 0.011, h, 0.011)
    const col = pick(flowers)
    b.put('detail', col, x, y + h, z, 0.065 * f, 0.041 * f, 0.063 * f, rand(), 0.4 * rand(), 0, 0.12)
    b.put(leaf, '#ffac19', x, y + h + 0.031 * f, z + 0.012 * f, 0.03 * f, 0.021 * f, 0.032 * f)
  }
  function bush(x: number, z: number, w: number) {
    const y = ground(x, z)
    const color = pick(['#59932b', '#80b42b', '#a8c430', '#558e31', '#497d37'])
    shadeSpots.push([x, z, w * 1.34])
    for (let i = 0; i < 6; i++) {
      const a = i * 2.4,
        r = i === 0 ? 0 : w * (0.32 + 0.29 * rand()),
        s = w * (i ? 0.33 + 0.29 * rand() : 0.75)
      b.put(
        'rock',
        tint(color, 0.82 + 0.35 * rand()),
        x + Math.sin(a) * r,
        y + s * 0.36,
        z + Math.cos(a) * r,
        s,
        s * (0.75 + rand() * 0.36),
        s,
        rand(),
        0,
        rand(),
        0.4,
      )
    }
  }
  for (const [x, z, h] of trees) {
    for (let i = 0; i < 4; i++) {
      const a = TAU * rand(),
        xx = x + Math.cos(a) * h * 0.26,
        zz = z + Math.sin(a) * h * 0.26
      if (radial(xx, zz) < 0.96 && !isPath(xx, zz, 0.07)) bush(xx, zz, 0.28 + rand() * 0.25)
    }
  }
  for (const [x, z] of [
    [-5.3, -0.93],
    [-4.67, -0.88],
    [-1.95, -1.38],
    [0.32, 0.41],
    [0.75, 0.34],
    [2.69, -0.88],
    [3.56, -1.09],
    [5.95, 2.1],
    [2.34, 4.77],
    [1.84, 4.83],
    [-1.55, 3.64],
    [-0.98, 4.14],
    [-4.06, 4.4],
  ]) {
    bush(x, z, 0.258 + rand() * 0.23)
  }
  for (let n = 0; n < 1280; n++) {
    const x = rand() * 16.86 - 8.34,
      z = rand() * 11.3 - 5.6
    if (radial(x, z) > 0.99 || isPath(x, z, 0.045) || beach(x, z) > 0.68) continue
    if (x < -1.8 && x > -6.51 && z < 3.12 && z > -0.8) continue
    if (buildings.some((p) => Math.abs(p.x - x) < 1.46 && Math.abs(p.z - z) < 1.04)) continue
    const y = ground(x, z)
    if (rand() < 0.166) {
      const size = 0.032 + rand() ** 3 * 0.149
      b.put(
        'detail',
        pick(['#c8af83', '#a39573', '#bda680']),
        x,
        y,
        z,
        size,
        size * 0.6,
        size * 0.76,
        rand(),
        0.17,
        0,
        0.3,
      )
    } else {
      const bloom = rand() < 0.22
      sprig(x, z, y, 0.57 + rand() * 0.59, bloom)
      if (bloom) sprig(x + 0.132, z + 0.09, y, 0.92, true)
    }
  }
  for (let i = 0; i < 280; i++) {
    const x = rand() * 12 - 6,
      z = rand() * 8 - 3.1
    if (!isPath(x, z, -0.022)) continue
    const r = rand() ** 3 * 0.083 + 0.022
    b.put(
      'detail',
      pick(['#ffe4a0', '#cd9555', '#f8d790', '#e4ac64']),
      x,
      ground(x, z) + 0.009,
      z,
      r,
      0.017,
      r * 0.7,
      rand() * 3,
    )
  }
}
function props(b: Batch) {
  // Timber farm gates, a direction post, the orchard and stacked hay.
  fence(b, [
    [-6.64, 0.72],
    [-5.64, 0.48],
    [-4.46, 0.11],
    [-3.4, -0.17],
    [-2.25, -0.54],
    [-2.02, 0.58],
    [-1.73, 1.58],
  ])
  fence(b, [
    [-1.56, 2.26],
    [-2.54, 2.63],
    [-3.54, 2.96],
    [-4.72, 3.36],
    [-5.18, 2.76],
  ])
  fence(b, [
    [2.62, -1.59],
    [3.41, -1.7],
    [4.24, -1.87],
    [5.05, -2.23],
  ])
  fence(
    b,
    [
      [2.33, 4.44],
      [3.14, 4.11],
      [4.04, 3.98],
    ],
    0.39,
  )
  fence(
    b,
    [
      [-7.36, 0.1],
      [-7.19, -0.89],
      [-6.33, -1.01],
    ],
    0.42,
  )
  const x = 0.29,
    z = 0.52,
    y = ground(x, z)
  b.put('bevel', '#834626', x, y + 0.557, z, 0.122, 1.24, 0.124, 0.13)
  for (const [h, ry, c] of [
    [0.97, -0.21, '#c7762d'],
    [0.727, 0.44, '#e49835'],
  ] as const) {
    const side = h > 0.8 ? -1 : 1
    b.put('bevel', c, x + 0.042 * side, y + h, z + 0.07, 0.883, 0.203, 0.074, ry, 0, 0.055 * side, 0.36)
    const dx = Math.cos(ry) * side * 0.459,
      dz = -Math.sin(ry) * side * 0.459
    b.put('box', c, x + dx, y + h + 0.021, z + dz + 0.07, 0.149, 0.149, 0.067, ry, 0, 0.785)
    for (let k = 0; k < 2; k++)
      b.put(
        'tube',
        '#ffefb6',
        x + side * 0.183,
        y + h + 0.019 + (k ? -0.03 : 0.03),
        z - Math.sin(ry) * side * 0.183 + 0.12,
        0.013,
        0.124,
        0.013,
        ry,
        0,
        (k ? 1 : -1) * side * 1.01,
      )
  }
  for (const [x, z, k] of [
    [-5.42, -0.75, 1],
    [-5.04, -1.27, 0.83],
    [-4.87, -0.86, 0.75],
    [-1.83, -2.18, 0.74],
  ]) {
    const h = 0.46 * k,
      y = ground(x, z)
    b.put('bevel', '#eb9d22', x, y + h * 0.46, z, 0.64 * k, h, 0.49 * k, 0.21, 0.03, 0.046, 0.33)
    for (const a of [-0.187, 0.187])
      b.put('box', '#9f6427', x + a * k, y + h * 0.47, z - a * k * 0.217, 0.026, h * 1.01, 0.5 * k, 0.21)
  }
  for (const [x, z] of [
    [-1.88, 2.84],
    [2.61, -0.028],
    [5.23, 2.33],
    [-4.49, -1.19],
  ]) {
    for (let i = 0; i < 4; i++) {
      const xx = x + (i % 2) * 0.24,
        zz = z + Math.floor(i / 2) * 0.18
      const r = 0.088 + rand() * 0.098,
        y = ground(xx, zz) + r * 0.67
      for (let j = 0; j < 5; j++)
        b.put(
          'detail',
          j % 2 ? '#fa6d05' : '#ff9220',
          xx + Math.sin(j * 1.257) * r * 0.52,
          y,
          zz + Math.cos(j * 1.257) * r * 0.52,
          r * 0.72,
          r * 0.94,
          r * 0.72,
        )
      b.put('tube', '#536d21', xx, y + r, zz, 0.019, 0.106, 0.019, 0.56, 0.27)
    }
  }
}
export function garden() {
  const b = new Batch(),
    canopy = new Batch()
  for (const [x, z, h, i] of trees) tree(b, canopy, x, z, h, i)
  plants(b)
  props(b)
  const group = new T.Group()
  const foliage = frosted(canopy.mesh(), 0.97)
  const mat = foliage.material as T.MeshStandardMaterial
  const frost = mat.onBeforeCompile
  mat.onBeforeCompile = (shader, renderer) => {
    frost.call(mat, shader, renderer)
    shader.uniforms.uTime = sunMix.time
    shader.vertexShader =
      'uniform float uTime;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
    transformed.x+=.013*sin(position.z+.8*uTime+position.x*.91)*position.y;`,
      )
  }
  mat.customProgramCacheKey = () => 'canopy'
  group.add(frosted(b.mesh(), 0.83), foliage, ...wheat())
  return group
}
