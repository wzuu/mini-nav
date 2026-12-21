import { createBuilding } from '../src/world/buildings'
import { batchStatic } from '../src/world/base'
import meshopt from 'meshoptimizer'
import { deflateRawSync } from 'node:zlib'

// Encode independently moving layers separately so daylight, frost and sails remain live.
export async function models() {
  const { MeshoptEncoder: encoder, MeshoptSimplifier: reducer } = meshopt
  await Promise.all([encoder.ready, reducer.ready])
  const bytes = (data) => Buffer.from(data).toString('base64')
  function pack(mesh) {
    const g = mesh.geometry
    const positions = g.attributes.position.array
    const count = positions.length / 3
    const attrs = ['position', 'normal', 'color'].map((key) => {
      // Quantize below a screen pixel at maximum zoom before delta compression.
      const precision = key === 'position' ? 4096 : 1024
      const a = g.attributes[key].array.map((n) => Math.round(n * precision) / precision)
      return bytes(encoder.encodeVertexBuffer(new Uint8Array(a.buffer), count, 12))
    })
    const full = Uint32Array.from(g.index.array)
    const levels = [
      full,
      ...[0.002, 0.009].map(
        (error, i) =>
          reducer.simplify(
            full,
            positions,
            3,
            Math.floor((full.length * (i ? 0.24 : 0.55)) / 3) * 3,
            error,
          )[0],
      ),
    ]
    return {
      count,
      attrs,
      levels: levels.map((ix) => [
        ix.length,
        bytes(
          encoder.encodeIndexBuffer(new Uint8Array(ix.buffer, ix.byteOffset, ix.byteLength), ix.length, 4),
        ),
      ]),
    }
  }
  const data = {}
  for (const kind of ['mill', 'farm', 'bakery'] as const) {
    const model = createBuilding(kind)
    batchStatic(model.root)
    const layers = model.root.children.filter((o) => o.isMesh)
    if (layers.length !== 3 || !layers[0].material.transparent || !layers[1].material.emissive.getHex())
      throw Error('Unexpected building layers: ' + kind)
    data[kind] = {
      chimneys: model.chimneys.map((c) => c.toArray()),
      layers: layers.map(pack),
      rotor: model.rotor && pack(model.rotor.children.find((o) => o.isMesh)),
    }
  }
  return bytes(deflateRawSync(JSON.stringify(data), { level: 9 }))
}
