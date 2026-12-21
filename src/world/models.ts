import * as T from 'three'
import { inflateSync, strFromU8 } from 'fflate'
import { animateBuilding } from './buildings'
import { MeshoptDecoder as decoder } from 'meshoptimizer/meshopt_decoder.module.js'
import packed from './packed'

type Layer = { count: number; attrs: string[]; levels: [number, string][] }
type Building = { chimneys: number[][]; layers: Layer[]; rotor?: Layer }
function bytes(text: string) {
  const decoded = atob(text)
  const out = new Uint8Array(decoded.length)
  for (let i = 0; i < out.length; i++) out[i] = decoded.charCodeAt(i)
  return out
}
export async function decodeModels() {
  if (!packed || !decoder.supported) return
  await decoder.ready
  const data: Record<string, Building> = JSON.parse(strFromU8(inflateSync(bytes(packed))))
  function unpack({ attrs, count, levels }: Layer, options: T.MeshStandardMaterialParameters) {
    const g = new T.BufferGeometry()
    attrs.forEach((a, i) => {
      const array = new Float32Array(count * 3)
      decoder.decodeVertexBuffer(new Uint8Array(array.buffer), count, 12, bytes(a))
      g.setAttribute(['position', 'normal', 'color'][i], new T.BufferAttribute(array, 3))
    })
    const indices = new Uint32Array(levels.reduce((sum, [n]) => sum + n, 0))
    let start = 0
    const ranges = levels.map(([n, text]) => {
      decoder.decodeIndexBuffer(new Uint8Array(indices.buffer, start * 4, n * 4), n, 4, bytes(text))
      const range = { start, count: n }
      start += n
      return range
    })
    g.setIndex(new T.BufferAttribute(indices, 1))
    g.setDrawRange(0, ranges[0].count)
    const mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, ...options }))
    mesh.castShadow = mesh.receiveShadow = true
    g.userData.ranges = ranges
    return mesh
  }
  return (kind: string) => {
    const { chimneys, layers, rotor } = data[kind]
    const root = new T.Group()
    const frost = unpack(layers[0], { transparent: true, roughness: 0.88 })
    const panes = unpack(layers[1], { emissive: 0xff932d, roughness: 0.46 })
    root.add(frost, panes, unpack(layers[2], { roughness: 0.85, side: T.DoubleSide }))
    const sails = rotor ? new T.Group() : undefined
    if (sails && rotor) {
      sails.userData.dynamic = true
      sails.position.set(0, 3.05, 1.458)
      sails.add(unpack(rotor, { roughness: 0.85, side: T.DoubleSide }))
      root.add(sails)
    }
    return animateBuilding(
      root,
      chimneys.map((c) => new T.Vector3().fromArray(c)),
      sails,
      frost,
      panes.material,
    )
  }
}
