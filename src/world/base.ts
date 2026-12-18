import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const TAU = Math.PI * 2
export const clamp = (x: number) => Math.min(1, Math.max(0, x))
export const smooth = (low: number, high: number, x: number) => T.MathUtils.smoothstep(x, low, high)
export function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
}
export let rand = random(630)
export let fineModels = false
export function beginIsland(fine: boolean) {
  // Rebuilding at a new detail level must keep the same scenery placement.
  rand = random(630)
  fineModels = fine
}
export function pick<T>(a: T[]) {
  return a[Math.floor(rand() * a.length)]
}
export type Point = [number, number]
export type XYZ = [number, number, number]
export const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export const tint = (color: string, brightness = 1) => new T.Color(color).multiplyScalar(brightness)

const box = new T.BoxGeometry()
const rock = new T.DodecahedronGeometry(1, 0)
const blob = new T.IcosahedronGeometry(1, 1)
const detail = new T.IcosahedronGeometry(1, 0)
const tube = new T.CylinderGeometry(1, 1, 1, 8)
const cone = new T.CylinderGeometry(0.025, 1, 1, 8)
const bevel = new RoundedBoxGeometry(1, 1, 1, 1, 0.11)
export const shapes = { box, rock, blob, detail, tube, cone, bevel }
const fineShapes = {
  ...shapes,
  blob: new T.IcosahedronGeometry(1, 2),
  tube: new T.CylinderGeometry(1, 1, 1, 16),
  cone: new T.CylinderGeometry(0.025, 1, 1, 16),
  bevel: new RoundedBoxGeometry(1, 1, 1, 2, 0.11),
}
const quat = new T.Quaternion(),
  matrix = new T.Matrix4(),
  euler = new T.Euler()
const pos = v(0, 0, 0),
  size = v(1, 1, 1),
  color = new T.Color(),
  up = v(0, 1, 0)

// Bake modeled details to a single indexed vertex-colored mesh per moving part.
export class Batch {
  private shapes = fineModels ? fineShapes : shapes
  p: number[] = []
  n: number[] = []
  c: number[] = []
  ix: number[] = []
  add(g: T.BufferGeometry, matrix: T.Matrix4, col: T.ColorRepresentation, shade = 0) {
    const offset = this.p.length / 3,
      a = g.attributes
    const norm = new T.Matrix3().getNormalMatrix(matrix)
    const tmp = new T.Vector3(),
      idx = g.index
    color.set(col)
    for (let i = 0; i < a.position.count; i++) {
      const light = 1 + shade * a.position.getY(i)
      tmp.fromBufferAttribute(a.position, i).applyMatrix4(matrix)
      this.p.push(tmp.x, tmp.y, tmp.z)
      tmp.fromBufferAttribute(a.normal, i).applyNormalMatrix(norm)
      this.n.push(tmp.x, tmp.y, tmp.z)
      if (a.color)
        this.c.push(
          color.r * a.color.getX(i) * light,
          color.g * a.color.getY(i) * light,
          color.b * a.color.getZ(i) * light,
        )
      else this.c.push(color.r * light, color.g * light, color.b * light)
    }
    for (let i = 0; i < (idx ? idx.count : a.position.count); i++)
      this.ix.push(offset + (idx ? idx.getX(i) : i))
  }
  put(
    shape: keyof typeof shapes | T.BufferGeometry,
    col: T.ColorRepresentation,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    ry = 0,
    rx = 0,
    rz = 0,
    shade = 0,
  ) {
    matrix.compose(pos.set(x, y, z), quat.setFromEuler(euler.set(rx, ry, rz, 'YXZ')), size.set(sx, sy, sz))
    this.add(typeof shape === 'string' ? this.shapes[shape] : shape, matrix, col, shade)
  }
  beam(a: XYZ, b: XYZ, width: number, col: T.ColorRepresentation, round = false, depth = width) {
    const from = new T.Vector3(...a),
      to = new T.Vector3(...b)
    const delta = to.clone().sub(from)
    const w = round ? width * 0.5 : width
    matrix.compose(
      from.lerp(to, 0.5),
      quat.setFromUnitVectors(up, delta.clone().normalize()),
      size.set(w, delta.length(), round ? depth * 0.5 : depth),
    )
    this.add(round ? this.shapes.tube : box, matrix, col)
  }
  mesh(mat: T.Material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
    g.setIndex(this.ix)
    this.p = []
    this.c = []
    this.ix = []
    this.n = []
    const m = new T.Mesh(g, mat)
    m.castShadow = m.receiveShadow = true
    return m
  }
}
export function batchStatic(root: T.Object3D) {
  const b = new Batch()
  const remove: T.Mesh[] = []
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert()
  function visit(o: T.Object3D) {
    if (o.userData.dynamic || !o.visible) return
    if (o instanceof T.Mesh) {
      const mat = o.material
      if (
        mat.color &&
        !mat.map &&
        !mat.transparent &&
        !(o instanceof T.InstancedMesh) &&
        o.geometry.attributes.normal
      ) {
        b.add(o.geometry, new T.Matrix4().multiplyMatrices(inv, o.matrixWorld), mat.color)
        remove.push(o)
      }
    }
    for (const child of o.children) visit(child)
  }
  visit(root)
  for (const m of remove) m.removeFromParent()
  if (b.p.length)
    root.add(b.mesh(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide })))
}
export const sunMix = {
  night: { value: 0 },
  dawn: { value: 0 },
  rain: { value: 0 },
  mist: { value: 0 },
  overcast: { value: 0 },
  storm: { value: 0 },
  snow: { value: 0 },
  evening: { value: 0 },
  time: { value: 0 },
}
export function frosted(m: T.Mesh, amount: number) {
  const mat = m.material as T.MeshStandardMaterial
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSnow = sunMix.snow
    shader.fragmentShader =
      'uniform float uSnow;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.97,1.),uSnow*${amount.toFixed(2)}*smoothstep(.02,.77,inverseTransformDirection(normalize(vNormal),viewMatrix).y));`,
      )
  }
  mat.customProgramCacheKey = () => 'frost' + amount
  return m
}
