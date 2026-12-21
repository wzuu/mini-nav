import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Batch, batchStatic, fineModels, sunMix } from './base'

type Point = [number, number, number]
type Building = 'farm' | 'bakery' | 'mill'
type Model = THREE.Group

const pi = Math.PI
const oak = 0xa46038,
  walnut = 0x693724,
  bark = 0x472924,
  rim = 0xcb8248
const cream = 0xffedc1,
  plaster = 0xffe6b7,
  glass = 0x334857,
  gold = 0xf6b447
const teal = 0x2d8388,
  brick = 0xb64c30,
  snow = 0xf9fcff,
  amber = 0xfcb253
const redTiles = [0xda4426, 0xee582b, 0xe94c26, 0xf16a34, 0xe55224, 0xd93e20]
const blueTiles = [0x2773ab, 0x2f89c7, 0x3083bd, 0x3e91c6, 0x2c74b6, 0x347fb4]
const stones = [0xb69b81, 0xb49577, 0xd0b698, 0xc3a483]
const paints = new Map<number, THREE.MeshStandardMaterial>()

function frame(parent: Model, x = 0, y = 0, z = 0, yaw = 0) {
  const part = new THREE.Group()
  part.position.set(x, y, z)
  part.rotation.y = yaw
  parent.add(part)
  return part
}

function piece(parent: Model, color: number, geom: THREE.BufferGeometry, x: number, y: number, z: number) {
  if (!paints.has(color)) paints.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.82 }))
  const part = new THREE.Mesh(geom, paints.get(color)!)
  part.position.set(x, y, z)
  part.castShadow = part.receiveShadow = true
  parent.add(part)
  return part
}

function block(p: Model, c: number, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) {
  const geom = r ? new RoundedBoxGeometry(w, h, d, fineModels ? 2 : 1, r) : new THREE.BoxGeometry(w, h, d)
  return piece(p, c, geom, x, y, z)
}

function oval(p: Model, c: number, x: number, y: number, z: number, rx: number, ry: number, rz: number) {
  const part = piece(p, c, new THREE.SphereGeometry(1, fineModels ? 16 : 8, fineModels ? 10 : 5), x, y, z)
  part.scale.set(rx, ry, rz)
  return part
}

function round(
  p: Model,
  c: number,
  x: number,
  y: number,
  z: number,
  top: number,
  bottom: number,
  height: number,
  n = 12,
) {
  return piece(
    p,
    c,
    new THREE.CylinderGeometry(top, bottom, height, fineModels && n >= 12 ? n * 2 : n),
    x,
    y,
    z,
  )
}

function beam(p: Model, c: number, from: Point, to: Point, width: number, depth = width) {
  const a = new THREE.Vector3(...from),
    b = new THREE.Vector3(...to)
  const center = a.clone().lerp(b, 0.5)
  const part = block(p, c, center.x, center.y, center.z, width, a.distanceTo(b), depth)
  part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize())
  return part
}

function arch(p: Model, c: number, w: number, h: number, z: number, depth: number) {
  const shape = new THREE.Shape()
  const r = w / 2
  shape.moveTo(-r, 0)
  shape.lineTo(r, 0)
  shape.lineTo(r, h - r)
  shape.absarc(0, h - r, r, 0, pi, false)
  shape.closePath()
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: fineModels ? 14 : 7,
  })
  piece(p, c, geom, 0, 0, z)
}

function door(p: Model, x: number, z: number, shade: number) {
  const entry = frame(p, x, 0.082, z)
  arch(entry, walnut, 0.805, 1.21, -0.09, 0.16)
  arch(entry, bark, 0.675, 1.148, 0.06, 0.016)
  arch(entry, shade, 0.625, 1.119, 0.074, 0.015)
  for (let i = -2; i <= 2; i++) block(entry, 0x523029, i * 0.12, 0.39, 0.092, 0.01, 0.78, 0.008)
  block(entry, walnut, 0, 0.786, 0.104, 0.641, 0.065, 0.04)
  const light = frame(entry, 0, 0.822)
  arch(light, glass, 0.485, 0.25, 0.085, 0.011)
  for (const angle of [-0.75, 0, 0.75]) {
    beam(light, rim, [0, 0, 0.109], [Math.sin(angle) * 0.245, Math.cos(angle) * 0.245, 0.109], 0.022)
  }
  for (const y of [0.13, 0.671]) block(entry, bark, -0.239, y, 0.112, 0.205, 0.043, 0.033)
  oval(entry, gold, 0.222, 0.405, 0.134, 0.05, 0.051, 0.045)
  block(entry, 0x98765c, 0, -0.048, 0.17, 1, 0.135, 0.405, 0.036)
  block(entry, 0xccb197, 0, -0.072, 0.4, 1.09, 0.094, 0.22, 0.029)
}

function flowerBox(p: Model, x: number, y: number, z: number, w: number) {
  block(p, walnut, x, y - 0.045, z, w, 0.145, 0.193, 0.023)
  block(p, rim, x, y + 0.021, z, w + 0.058, 0.042, 0.218)
  const blossoms = [0xffc239, 0xe54137, 0xfaf0c1, 0xf45026]
  for (let i = 0; i < 7; i++) {
    const u = x + w * (i / 7 - 0.43)
    const v = y + 0.086 + Math.sin(i * 5) * 0.023
    oval(p, i % 2 ? 0x749430 : 0x4d8735, u, v, z + 0.018, 0.103, 0.086, 0.12)
    const front = z + 0.045 + Math.sin(i) * 0.042
    if (fineModels) {
      const flower = frame(p, u, v + 0.079, front)
      flower.rotation.x = -0.65
      for (let j = 0; j < 5; j++) {
        const a = i + (j * 2 * pi) / 5
        oval(flower, blossoms[i % 4], Math.cos(a) * 0.038, Math.sin(a) * 0.038, 0, 0.029, 0.029, 0.018)
      }
      oval(flower, gold, 0, 0, 0.014, 0.024, 0.024, 0.017)
    } else oval(p, blossoms[i % 4], u, v + 0.079, front, 0.051, 0.051, 0.051)
  }
}

function windowBox(p: Model, x: number, y: number, z: number, shutterColor: number, planter = false) {
  const w = frame(p, x, y, z)
  block(w, walnut, 0, 0, 0, 0.654, 0.766, 0.103, 0.024)
  block(w, glass, 0, 0, 0.052, 0.526, 0.619, 0.036)
  block(w, amber, 0, -0.138, 0.074, 0.485, 0.268, 0.023)
  block(w, cream, 0, 0, 0.094, 0.038, 0.646, 0.041)
  block(w, cream, 0, 0.016, 0.095, 0.541, 0.044, 0.044)
  block(w, oak, 0, -0.365, 0.081, 0.79, 0.085, 0.18, 0.018)
  if (shutterColor) {
    for (const s of [-1, 1]) {
      const shutter = frame(w, 0.437 * s, 0, 0.057, -0.22 * s)
      block(shutter, shutterColor, 0, 0, 0, 0.193, 0.666, 0.066, 0.017)
      if (fineModels)
        for (let i = -2; i <= 2; i++)
          block(shutter, shutterColor, 0, i * 0.073, 0.039, 0.158, 0.061, 0.022).rotation.x = -0.34
      for (const v of [0.219, -0.219]) block(shutter, walnut, 0, v, 0.032, 0.182, 0.043, 0.024)
    }
  }
  if (planter) flowerBox(w, 0, -0.369, 0.172, 0.745)
  return w
}

function lantern(p: Model, x: number, y: number, z: number) {
  const l = frame(p, x, y, z)
  block(l, bark, 0, 0.176, 0.081, 0.051, 0.048, 0.226)
  round(l, bark, 0, 0.109, 0.167, 0.027, 0.117, 0.11, 6)
  round(l, amber, 0, -0.022, 0.167, 0.093, 0.074, 0.174, 6)
  round(l, walnut, 0, -0.134, 0.167, 0.099, 0.061, 0.054, 6)
}

function chimney(p: Model, x: number, z: number, top: number): THREE.Vector3 {
  const c = frame(p, x, top, z)
  block(c, 0xa95736, 0, -0.716, 0, 0.425, 1.235, 0.436, 0.028)
  for (let i = 0; i < 6; i++) {
    const y = -0.82 + i * 0.116
    block(c, i % 2 ? 0xb96443 : 0xcd7445, i % 2 ? -0.098 : 0.079, y, 0.219, 0.179, 0.092, 0.016)
    block(c, i % 2 ? brick : 0xbc6037, 0.213, y, i % 2 ? 0.074 : -0.084, 0.019, 0.089, 0.184)
  }
  block(c, 0x8e452a, 0, -0.171, 0, 0.49, 0.097, 0.502, 0.01)
  block(c, 0xe4b48b, 0, -0.065, 0, 0.563, 0.13, 0.564, 0.021)
  block(c, bark, 0, 0.002, 0, 0.323, 0.021, 0.329)
  for (const s of [-1, 1]) block(c, snow, 0, 0.027, s * 0.225, 0.568, 0.094, 0.134, 0.04)
  return new THREE.Vector3(x, top + 0.01, z)
}

// Each course overlaps the next one. Rounded tile toes stay visible at the eaves.
function tileGeometry(width: number, length: number, thick: number) {
  const shape = new THREE.Shape()
  const a = width / 2,
    b = length / 2
  shape.moveTo(-a, b)
  shape.lineTo(a, b)
  shape.lineTo(a, -b + 0.028)
  shape.quadraticCurveTo(0, -b - 0.026, -a, -b + 0.028)
  shape.closePath()
  return new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 3 })
    .translate(0, 0, -thick / 2)
    .rotateX(-pi / 2)
}

function roof(
  p: Model,
  width: number,
  depth: number,
  eave: number,
  peak: number,
  colors: number[],
  small = false,
) {
  const w = width + (small ? 0.254 : 0.407)
  const slope = Math.atan2(peak - eave, depth / 2)
  const length = (depth / 2 + (small ? 0.089 : 0.195)) / Math.cos(slope)
  const rows = Math.round(length / 0.287)
  const count = Math.round(w / 0.299)
  const step = length / rows
  const pitch = w / count
  const base = colors === redTiles ? 0xa6311e : 0x205072
  const lip = colors === redTiles ? 0xf47639 : 0x50a0ca
  const full = tileGeometry(pitch - 0.005, step + 0.054, 0.069)
  const half = tileGeometry(pitch / 2 - 0.005, step + 0.054, 0.069)
  for (const s of [0, 1]) {
    const face = frame(p, 0, peak, 0, pi * s)
    face.rotation.order = 'YXZ'
    face.rotation.x = slope
    block(face, base, 0, 0, length / 2, w, 0.125, length, 0.027)
    block(face, walnut, 0, -0.055, length - 0.059, w + 0.047, 0.104, 0.147, 0.021)
    for (let j = 0; j < rows; j++) {
      const offset = j % 2
      for (let i = 0; i < count + offset; i++) {
        const edge = offset && (i === 0 || i === count)
        const x = edge ? (i === 0 ? -1 : 1) * (w / 2 - pitch / 4) : (i - (count - 1 + offset) / 2) * pitch
        const idx = Math.floor(Math.abs(Math.cos(i * 1.78 + j * 7.15) * 437.9)) % colors.length
        const tile = piece(
          face,
          colors[idx],
          edge ? half : full,
          x,
          0.088 + 0.004 * Math.sin(i * 9 + j),
          (j + 0.5) * step,
        )
        tile.rotation.x = -0.108
      }
    }
    for (const end of [-1, 1]) {
      block(face, oak, (w / 2) * end, -0.023, length / 2, 0.076, 0.202, length + 0.042, 0.023)
      block(face, lip, (w / 2) * end, 0.095, length / 2, 0.09, 0.082, length + 0.053, 0.022)
    }
    const snowLine = length - (small ? 0.208 : 0.357)
    block(face, snow, 0, 0.157, snowLine / 2, w - 0.028, 0.129, snowLine + 0.084, 0.058)
    for (let i = 0; i < count; i++) {
      const x = -w / 2 + (i + 0.5) * pitch
      const drift = 0.59 + 0.23 * Math.cos(i * 1.33) + 0.17 * Math.sin(i * 4.93)
      oval(
        face,
        snow,
        x,
        0.147,
        snowLine - 0.028,
        pitch * 0.696,
        0.08 + 0.011 * Math.sin(i * 2),
        (length - snowLine) * drift + 0.043,
      )
    }
  }
  const n = Math.round(w / 0.347),
    dx = (w + 0.139) / n
  for (let i = 0; i < n; i++) {
    round(
      p,
      colors[i % 2 ? 3 : 1],
      (i - (n - 1) / 2) * dx,
      peak + 0.126,
      0,
      0.123,
      0.143,
      dx,
      12,
    ).rotation.z = pi / 2
  }
  block(p, snow, 0, peak + 0.247, 0, w + 0.17, 0.143, 0.385, 0.07)
}

function gable(
  p: Model,
  width: number,
  depth: number,
  bottom: number,
  eave: number,
  peak: number,
  color: number,
) {
  const shape = new THREE.Shape()
  shape.moveTo(-depth / 2, bottom)
  shape.lineTo(depth / 2, bottom)
  shape.lineTo(depth / 2, eave)
  shape.lineTo(0, peak)
  shape.lineTo(-depth / 2, eave)
  shape.closePath()
  const geom = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false })
  piece(p, color, geom, -width / 2, 0, 0).rotation.y = pi / 2
}

function shell(p: Model, shop: boolean) {
  const w = shop ? 3.1 : 3.55,
    d = shop ? 2.05 : 2.45
  const eave = shop ? 1.55 : 1.634,
    peak = shop ? 2.29 : 2.677
  gable(p, w, d, -0.055, eave, peak, shop ? 0xffd989 : plaster)
  roof(p, w, d, eave, peak, shop ? blueTiles : redTiles)
  block(p, 0x92745c, 0, 0.097, 0, w + 0.123, 0.269, d + 0.115)
  // Place the masonry on its own wall plane so the corner stones wrap neatly.
  for (let i = 0; i < 4; i++) {
    const length = i % 2 ? d : w
    const wall = frame(p, 0, 0, 0, (i * pi) / 2)
    wall.translateZ((i % 2 ? w : d) / 2)
    const n = Math.ceil(length / 0.41)
    for (let j = 0; j < n; j++) {
      block(
        wall,
        stones[(j + i) % stones.length],
        ((j - (n - 1) / 2) * length) / n,
        0.115,
        0.052,
        length / n - 0.009,
        0.253 + 0.034 * Math.sin(j * 3.6),
        0.091,
        0.019,
      )
    }
    block(wall, walnut, 0, eave - 0.14, 0, length + 0.089, 0.131, 0.131)
    block(wall, oak, 0, 0.27, 0.036, length, 0.087, 0.069)
    block(wall, walnut, -length / 2, eave / 2, 0, 0.145, eave, 0.145, 0.017)
    if (i % 2) {
      const span = length / 2
      for (const side of [-1, 1]) {
        beam(wall, oak, [0, peak - 0.1, 0.03], [side * span, eave - 0.106, 0.03], 0.098)
        beam(
          wall,
          walnut,
          [side * span, eave - 0.683, 0.026],
          [side * (span - 0.53), eave - 0.173, 0.026],
          0.098,
        )
      }
      if (shop) {
        round(wall, walnut, 0, 1.797, 0.023, 0.26, 0.26, 0.103, 16).rotation.x = pi / 2
        round(wall, glass, 0, 1.797, 0.088, 0.191, 0.191, 0.049, 16).rotation.x = pi / 2
        block(wall, cream, 0, 1.797, 0.119, 0.377, 0.036, 0.037)
        block(wall, cream, 0, 1.797, 0.119, 0.036, 0.377, 0.037)
      } else {
        for (const x of [-0.49, 0, 0.49]) {
          const h = x === 0 ? 1 : 0.6
          block(wall, oak, x, eave - 0.14 + h / 2, 0, 0.101, h, 0.083)
        }
      }
      windowBox(wall, 0, 0.88, 0, shop ? teal : brick, i === 1)
    }
  }
}

function farm(p: Model) {
  shell(p, false)
  door(p, -0.19, 1.273, 0xc3652e)
  lantern(p, 0.404, 1.066, 1.24)
  for (const x of [-1.169, 1.058]) windowBox(p, x, 0.901, 1.221, teal, true)
  for (const x of [-0.64, 0.274]) block(p, oak, x, 0.862, 1.24, 0.099, 1.207, 0.093)
  const dormer = frame(p, 0.227, 0, 0.69, pi / 2)
  gable(dormer, 0.93, 1.099, 1.697, 2.265, 2.721, cream)
  roof(dormer, 0.93, 1.099, 2.265, 2.721, redTiles, true)
  const front = frame(dormer, -0.467, 0, 0, -pi / 2)
  for (const x of [-0.482, 0.482]) block(front, oak, x, 2.071, 0, 0.085, 0.417, 0.079)
  windowBox(front, 0, 2.167, 0, teal).scale.setScalar(0.737)
  return chimney(p, -1.024, -0.236, 3.305)
}

function bread(p: Model, x: number, y: number, z: number, baguette = false) {
  const loaf = frame(p, x, y, z)
  const rx = baguette ? 0.322 : 0.139,
    ry = baguette ? 0.069 : 0.086
  oval(loaf, 0xe99329, 0, 0, 0, rx, ry, 0.085)
  for (const i of [-1, 0, 1]) {
    oval(
      loaf,
      0xffdc83,
      i * rx * 0.39,
      ry * (i === 0 ? 0.709 : 0.601),
      0.041,
      baguette ? 0.027 : 0.013,
      0.021,
      0.055,
    ).rotation.y = 0.424
  }
  return loaf
}

function bakery(p: Model) {
  shell(p, true)
  door(p, -1.05, 1.07, teal)
  const shop = frame(p, 0.436, 0, 1.026)
  block(shop, walnut, 0, 0.855, 0, 1.868, 1.126, 0.141, 0.03)
  block(shop, 0x4d3025, 0, 0.787, 0.068, 1.651, 0.94, 0.072)
  block(shop, oak, 0, 0.79, 0.146, 1.69, 0.053, 0.131)
  for (let i = 0; i < 5; i++) bread(shop, (i - 2) * 0.308, 0.876, 0.163)
  // Glazed wooden display counter and two trays of freshly scored loaves.
  block(shop, oak, 0, 0.253, 0.395, 1.796, 0.529, 0.556, 0.02)
  for (let i = 0; i < 10; i++) {
    block(shop, i % 2 ? 0xc07b40 : 0xb36a37, (i - 4.5) * 0.176, 0.261, 0.672, 0.167, 0.449, 0.042)
  }
  block(shop, walnut, 0, 0.074, 0.689, 1.817, 0.069, 0.052)
  block(shop, rim, 0, 0.502, 0.402, 1.919, 0.089, 0.659, 0.026)
  for (const s of [-1, 1]) {
    block(shop, walnut, s * 0.427, 0.569, 0.426, 0.82, 0.083, 0.517, 0.026)
    block(shop, 0xd89548, s * 0.427, 0.592, 0.674, 0.81, 0.066, 0.047)
    block(shop, walnut, s * 0.919, 0.859, 0.568, 0.072, 0.689, 0.071)
    beam(shop, rim, [s * 0.919, 0.699, 0.578], [s * 0.919, 1.143, 0.143], 0.062)
  }
  for (let i = 0; i < 4; i++) {
    const loaf = bread(shop, -0.708 + i * 0.183, 0.789, 0.412, true)
    loaf.rotation.z = 1.44 - i * 0.052
    loaf.rotation.x = -0.489
  }
  for (let i = 0; i < 5; i++)
    bread(shop, 0.164 + (i % 3) * 0.246 + 0.031 * i, i < 3 ? 0.668 : 0.769, i < 3 ? 0.514 : 0.324)
  // A rounded, scalloped valance on a striped canvas hood.
  const scallop = new THREE.Shape()
  scallop.moveTo(-0.112, 0.073)
  scallop.lineTo(0.112, 0.073)
  scallop.lineTo(0.112, -0.02)
  scallop.quadraticCurveTo(0, -0.171, -0.112, -0.02)
  scallop.closePath()
  const cut = new THREE.ExtrudeGeometry(scallop, { depth: 0.042, bevelEnabled: false, curveSegments: 6 })
  for (let i = -4; i <= 4; i++) {
    const tint = i % 2 ? 0xfff4d0 : 0xe74a31
    block(shop, tint, i * 0.225, 1.278, 0.394, 0.225, 0.063, 0.828, 0.019).rotation.x = 0.289
    piece(shop, tint, cut, i * 0.225, 1.109, 0.753)
  }
  const sign = frame(shop, -0.073, 1.747, 0.219)
  sign.rotation.x = -0.163
  block(sign, walnut, 0, 0, 0, 1.083, 0.444, 0.157, 0.073)
  block(sign, gold, 0, 0, 0.067, 1.009, 0.389, 0.06, 0.029)
  block(sign, 0x854129, 0, 0, 0.094, 0.965, 0.354, 0.048, 0.024)
  const icon = bread(sign, 0, 0, 0.122, true)
  icon.rotation.set(0.836, 0, 0.112)
  icon.scale.set(1.09, 1.681, 1.3)
  for (const x of [-0.426, 0.426]) oval(sign, gold, x, 0, 0.127, 0.029, 0.029, 0.021)
  return chimney(p, 0.983, -0.209, 2.933)
}

function balcony(p: Model) {
  round(p, walnut, 0, 1.506, 0, 1.292, 1.272, 0.123, 20)
  round(p, rim, 0, 1.579, 0, 1.296, 1.301, 0.044, 20)
  const a = pi / 10
  for (let i = 0; i < 20; i++) {
    const post = frame(p, 0, 0, 0, i * a)
    block(post, walnut, 0, 1.759, 1.262, 0.057, 0.416, 0.062)
    if (i % 2 === 0) beam(post, walnut, [0, 1.056, 0.954], [0, 1.49, 1.228], 0.087)
    const span = frame(post, 0, 0, 0, a / 2)
    block(span, oak, 0, 1.771, 1.246, 0.402, 0.044, 0.044)
    block(span, rim, 0, 1.964, 1.246, 0.418, 0.063, 0.077)
    block(span, snow, 0, 2.015, 1.246, 0.416, 0.052, 0.085)
  }
}

function millCap(p: Model) {
  round(p, walnut, 0, 3.397, 0, 1.068, 0.902, 0.173, 24)
  round(p, rim, 0, 3.437, 0, 1.095, 1.074, 0.073, 24)
  // A flared, stepped profile like a cap of overlapping curved terracotta scales.
  const rings = [
    [3.46, 1.067],
    [3.627, 0.891],
    [3.834, 0.809],
    [4.024, 0.698],
    [4.215, 0.558],
    [4.383, 0.389],
    [4.514, 0.136],
  ]
  for (let i = 0; i < rings.length - 1; i++) {
    const [y, radius] = rings[i],
      [yy, next] = rings[i + 1]
    const n = Math.round(radius * 19)
    const arc = (pi * 2) / n
    round(p, 0xa62c1e, 0, (y + yy) / 2, 0, next, radius, yy - y + 0.028, 24)
    for (let j = 0; j < n; j++) {
      const tile = new THREE.CylinderGeometry(
        next + 0.023,
        radius + 0.053,
        yy - y,
        2,
        1,
        true,
        j * arc + i * 0.11,
        arc - 0.007,
      )
      piece(p, redTiles[(i * 3 + j * 7) % redTiles.length], tile, 0, (y + yy) / 2, 0)
    }
    if (i > 0) round(p, snow, 0, (y + yy) / 2 + 0.047, 0, next + 0.071, radius + 0.067, yy - y + 0.019, 24)
  }
  round(p, walnut, 0, 4.539, 0, 0.069, 0.168, 0.091)
  oval(p, gold, 0, 4.623, 0, 0.09, 0.106, 0.09)
}

function sail(p: Model) {
  block(p, walnut, 0, 1.08, 0, 0.106, 2.174, 0.124, 0.023)
  block(p, rim, -0.008, 1.194, 0.064, 0.052, 1.916, 0.018)
  beam(p, walnut, [0.32, 0.587, 0], [0.547, 2.12, 0], 0.056)
  const linen = new THREE.Shape()
  linen.moveTo(0.021, 0.896)
  linen.lineTo(0.369, 0.914)
  linen.lineTo(0.533, 2.097)
  linen.lineTo(0.025, 2.118)
  linen.closePath()
  piece(p, 0xfff2ce, new THREE.ExtrudeGeometry(linen, { depth: 0.044, bevelEnabled: false }), 0, 0, -0.029)
  for (let i = 0; i < 6; i++) {
    const t = i / 5
    const width = 0.413 + 0.224 * t
    block(
      p,
      i === 0 || i === 5 ? walnut : oak,
      width / 2 - 0.044,
      0.602 + t * 1.507,
      0.024,
      width,
      i < 2 || i === 5 ? 0.055 : 0.032,
      0.036,
    )
  }
  beam(p, oak, [0.163, 0.611, 0.041], [0.282, 2.113, 0.041], 0.023)
  for (const y of [0.377, 0.524]) block(p, gold, 0, y, 0, 0.147, 0.061, 0.148)
}

function mill(p: Model) {
  round(p, plaster, 0, 1.703, 0, 0.698, 1.134, 3.461, 24)
  round(p, 0x98765c, 0, 0.143, 0, 1.132, 1.155, 0.302, 24)
  for (let i = 0; i < 22; i++) {
    const base = frame(p, 0, 0, 0, (i * pi) / 11)
    block(base, stones[i % 4], 0, 0.133, 1.122, 0.319, 0.312 + Math.sin(i * 3.19) * 0.04, 0.114, 0.026)
  }
  const entry = frame(p, 0, 0, 1.12)
  entry.rotation.x = -0.125
  door(entry, 0, 0, 0xb9542a)
  lantern(entry, 0.508, 0.951, -0.091)
  for (const s of [-1, 1]) {
    const side = frame(p, 0, 0, 0, s * 1.247)
    windowBox(side, 0, 0.846, 1.008, teal, true).rotation.x = -0.125
  }
  for (let i = 0; i < 4; i++) {
    const side = frame(p, 0, 0, 0, (i * pi) / 2)
    const w = windowBox(side, 0, 2.364, 0.817, brick)
    w.rotation.x = -0.126
    w.scale.setScalar(0.827)
  }
  balcony(p)
  millCap(p)
  round(p, walnut, 0, 3.05, 1.037, 0.142, 0.198, 0.854, 12).rotation.x = pi / 2
  const rotor = frame(p, 0, 3.05, 1.458)
  for (let i = 0; i < 4; i++) {
    const arm = frame(rotor)
    arm.rotation.z = (i * pi) / 2
    sail(arm)
  }
  round(rotor, walnut, 0, 0, 0, 0.261, 0.256, 0.249, 16).rotation.x = pi / 2
  round(rotor, 0xda7835, 0, 0, 0.123, 0.211, 0.222, 0.069, 16).rotation.x = pi / 2
  round(rotor, bark, 0, 0, 0.171, 0.127, 0.127, 0.071, 12).rotation.x = pi / 2
  oval(rotor, gold, 0, 0, 0.228, 0.089, 0.089, 0.063)
  batchStatic(rotor)
  rotor.userData.dynamic = true
  return rotor
}

// Separate the parts that respond to weather and daylight before the scene
// combines the rest of the model into a single static mesh.
function collectLayers(root: Model) {
  const ice = new Batch(),
    windows = new Batch()
  const layers: THREE.Mesh[] = []
  root.updateMatrixWorld(true)
  root.traverse((part) => {
    if (!(part instanceof THREE.Mesh)) return
    const mat = part.material
    if (mat === paints.get(snow)) ice.add(part.geometry, part.matrixWorld, snow)
    else if (mat === paints.get(glass) || mat === paints.get(amber))
      windows.add(part.geometry, part.matrixWorld, mat.color)
    else return
    layers.push(part)
  })
  for (const part of layers) part.removeFromParent()
  const frost = ice.mesh(
    new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, roughness: 0.88 }),
  )
  const light = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xff932d, roughness: 0.46 })
  const panes = windows.mesh(light)
  frost.userData.dynamic = panes.userData.dynamic = true
  root.add(frost, panes)
  return { frost, light }
}

export function createBuilding(kind: Building) {
  const root = new THREE.Group()
  const chimneys: THREE.Vector3[] = []
  const rotor = kind === 'mill' ? mill(root) : undefined
  if (kind === 'farm') chimneys.push(farm(root))
  if (kind === 'bakery') chimneys.push(bakery(root))
  const { frost, light } = collectLayers(root)
  return animateBuilding(root, chimneys, rotor, frost, light)
}

export function animateBuilding(
  root: Model,
  chimneys: THREE.Vector3[],
  rotor: Model | undefined,
  frost: THREE.Mesh<THREE.BufferGeometry, THREE.Material>,
  light: THREE.MeshStandardMaterial,
) {
  function update(time: number, amount: number) {
    if (rotor) rotor.rotation.z = 0.782 - time * 0.181
    light.emissiveIntensity =
      1.65 * sunMix.night.value + 0.35 * sunMix.dawn.value + 0.92 * sunMix.evening.value + 0.179 * amount
    frost.visible = amount > 0.005
    frost.position.y = (amount - 1) * 0.159
    frost.material.opacity = Math.min(1, amount * 1.35)
    frost.castShadow = amount > 0.61
  }
  update(0, 0)
  return { root, chimneys, update, rotor }
}
