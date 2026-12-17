import * as T from 'three'
import { Batch, TAU, random, v, type XYZ } from './base'

const cream = 0xfff4d6,
  red = 0xe84124,
  navy = 0x203c51,
  brass = 0xf7b342
const oak = 0x99512e,
  endGrain = 0xe9a762,
  rope = 0xe5b979,
  iron = 0x474147
const I = new T.Matrix4()
const postX = 0.735,
  postZ = [0.19, 1.4, 2.67, 3.94]

function cord(batch: Batch, path: XYZ[], radius: number, colour: number, steps = 8) {
  const c = new T.CatmullRomCurve3(path.map((p) => v(...p)))
  batch.add(new T.TubeGeometry(c, steps, radius, 6), I, colour)
}

function coil(batch: Batch, x: number, y: number, z: number, size: number) {
  const points: XYZ[] = []
  for (let i = 0; i <= 48; i++) {
    const a = (i * TAU) / 16,
      r = size * (0.23 + (0.77 * i) / 48)
    points.push([x + r * Math.cos(a), y + size * 0.095, z + 1.24 * r * Math.sin(a)])
  }
  cord(batch, points, size * 0.096, rope, 42)
}

function lifebuoy(batch: Batch, x: number, y: number, z: number, r: number, yaw = 0) {
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI * i) / 2 + 0.17
    for (const [start, length, colour] of [
      [a, 1.08, red],
      [a + 1.08, Math.PI / 2 - 1.08, cream],
    ]) {
      const arc = new T.TorusGeometry(r * 0.77, r * 0.23, 8, Math.ceil(length * 5), length)
      batch.put(arc, colour, x, y, z, 1, 1, 1, yaw, 0, start)
    }
  }
}

function crate(batch: Batch, x: number, z: number) {
  batch.put('bevel', 0xb56b37, x, 0.837, z, 0.433, 0.394, 0.43)
  for (const s of [-1, 1]) {
    batch.put('box', endGrain, x, 0.84 + 0.16 * s, z, 0.462, 0.056, 0.46)
    for (const t of [-1, 1]) batch.put('box', 0xd3894d, x + s * 0.191, 0.84, z + t * 0.19, 0.07, 0.39, 0.07)
  }
  batch.put('box', endGrain, x, 0.84, z + 0.217, 0.42, 0.046, 0.026, 0, 0, 0.7)
  batch.put('box', endGrain, x + 0.217, 0.84, z, 0.026, 0.046, 0.42, 0, -0.7)
  for (const s of [-1, 1]) batch.put('box', oak, x + 0.071 * s, 1.036, z, 0.012, 0.005, 0.377)
}

function cask(batch: Batch, x: number, z: number) {
  const body = new T.LatheGeometry(
    [
      new T.Vector2(0.171, 0),
      new T.Vector2(0.196, 0.104),
      new T.Vector2(0.206, 0.22),
      new T.Vector2(0.196, 0.336),
      new T.Vector2(0.171, 0.44),
    ],
    14,
  )
  batch.put(body, 0xb36734, x, 0.64, z, 1, 1, 1)
  const hoop = new T.CylinderGeometry(0.206, 0.206, 0.046, 14)
  for (const s of [-1, 1]) batch.put(hoop, iron, x, 0.86 + s * 0.122, z, 1, 1, 1)
  batch.put('tube', endGrain, x, 1.071, z, 0.175, 0.018, 0.175)
  batch.put('tube', oak, x + 0.077, 1.089, z + 0.028, 0.03, 0.021, 0.03)
  batch.put(new T.TorusGeometry(0.168, 0.014, 5, 14), oak, x, 1.08, z, 1, 1, 1, 0, Math.PI / 2)
}

function buildPier() {
  const b = new Batch(),
    rand = random(987)
  const timbers = [0xce8747, 0xda9357, 0xc17b46, 0xe29d5b, 0xcd884c, 0xde8f4a]
  for (const s of [-1, 1]) {
    b.put('bevel', 0x783c25, s * 0.493, 0.447, 2.035, 0.172, 0.182, 4.07)
  }
  for (const z of postZ) b.put('bevel', oak, 0, 0.444, z, 1.54, 0.207, 0.175)
  b.put('bevel', oak, 0, 0.464, 4.011, 1.443, 0.17, 0.086)
  for (let i = 0; i < 15; i++) {
    const z = 0.27 * (i + 0.5),
      yaw = (rand() - 0.5) * 0.011
    const col = timbers[Math.floor(rand() * timbers.length)]
    b.put('bevel', col, (rand() - 0.5) * 0.03, 0.582, z, 1.458 + rand() * 0.05, 0.116, 0.258, yaw)
    for (const s of [-1, 1]) b.put('tube', iron, 0.493 * s, 0.639, z, 0.018, 0.009, 0.018)
    // Thin, intermittent streaks in the grain, never across a board joint.
    if (i % 3 !== 0)
      b.put('box', 0xad653e, rand() * 0.76 - 0.38, 0.641, z + 0.062, 0.126 + rand() * 0.43, 0.002, 0.009, yaw)
  }
  for (const s of [-1, 1]) {
    const x = s * postX
    postZ.forEach((z, i) => {
      const top = 0.934 + 0.054 * rand()
      b.put('tube', oak, x, top / 2 - 0.117, z, 0.103, top + 0.234, 0.103)
      b.put('tube', endGrain, x, top, z, 0.103, 0.015, 0.103)
      b.put('tube', 0xc47a3d, x, top + 0.01, z, 0.064, 0.006, 0.064)
      for (let turn = 0; turn < 2; turn++) {
        b.put(
          new T.TorusGeometry(0.106, 0.022, 6, 12),
          rope,
          x,
          0.828 + turn * 0.042,
          z,
          1,
          1,
          1,
          0,
          Math.PI / 2,
        )
      }
      if (i !== 0 && (s === -1 || i === 1)) {
        cord(
          b,
          [
            [x, 0.85, postZ[i - 1]],
            [x, 0.728, (z + postZ[i - 1]) * 0.5],
            [x, 0.85, z],
          ],
          0.023,
          rope,
        )
      }
    })
  }

  crate(b, -0.437, 0.51)
  cask(b, -0.468, 1.02)
  coil(b, 0.445, 0.64, 2.236, 0.161)
  cask(b, -0.469, 3.54)
  lifebuoy(b, -0.172, 0.427, 4.109, 0.257)
  for (const s of [-1, 1])
    b.beam([-0.17 + s * 0.137, 0.633, 4.022], [-0.17 + s * 0.137, 0.57, 4.112], 0.027, rope, true)

  // Half-cylinder wicker lobster pot with a pair of floats.
  const cx = -0.474,
    cz = 2.04
  b.put('bevel', 0x23505b, cx, 0.691, cz, 0.41, 0.098, 0.638)
  for (let i = 0; i < 6; i++) {
    b.put(
      new T.TorusGeometry(0.2, 0.015, 5, 10, Math.PI),
      i % 5 === 0 ? oak : 0x53817b,
      cx,
      0.724,
      cz + 0.121 * (i - 2.5),
      1,
      1,
      1,
    )
  }
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * i) / 6
    b.put('box', 0x2c6466, cx + 0.199 * Math.cos(a), 0.724 + 0.199 * Math.sin(a), cz, 0.019, 0.019, 0.65)
  }
  b.put('blob', 0xf9801e, cx + 0.041, 0.966, cz + 0.148, 0.081, 0.081, 0.081)
  b.put('blob', cream, cx + 0.157, 0.89, cz + 0.232, 0.074, 0.074, 0.074)

  // An amber lantern on the seaward post.
  const x = -postX,
    z = postZ[3]
  b.put('tube', navy, x, 1.007, z, 0.099, 0.063, 0.099)
  b.put('tube', 0xffda73, x, 1.123, z, 0.077, 0.19, 0.077)
  b.put(new T.CylinderGeometry(0.036, 0.122, 0.089, 8), navy, x, 1.246, z, 1, 1, 1)
  for (const s of [-1, 1]) b.put('tube', navy, x + 0.078 * s, 1.126, z, 0.012, 0.211, 0.012)
  b.put('blob', brass, x, 1.304, z, 0.032, 0.032, 0.032)
  return b.mesh()
}

// Each station gives beam, length and sheer. Follow a rounded transom to
// the raised bow, then mirror the stations down the other side.
const halfHull: XYZ[] = [
  [0, -1.35, 0.04],
  [0.318, -1.346, 0.04],
  [0.446, -1.302, 0.033],
  [0.513, -1.191, 0.025],
  [0.58, -0.87, 0.011],
  [0.61, -0.49, 0],
  [0.615, -0.064, 0],
  [0.592, 0.347, 0.014],
  [0.537, 0.667, 0.038],
  [0.433, 0.93, 0.077],
  [0.292, 1.152, 0.125],
  [0.117, 1.322, 0.17],
  [0, 1.381, 0.182],
]
const hull: XYZ[] = [...halfHull]
for (let i = halfHull.length - 2; i > 0; i--) {
  const [x, z, rise] = halfHull[i]
  hull.push([-x, z, rise])
}

function paintHull(b: Batch) {
  // Each strake uses its own normals for a crisp painted chine. The last
  // strips roll over the gunwale and down to the interior teak deck.
  const profile: [number, number, number, number, number][] = [
    // y, beam factor, length factor, sheer factor, colour up to this edge
    [-0.265, 0.61, 0.8, 0, navy],
    [-0.024, 0.836, 0.918, 0.1, navy],
    [0.065, 0.911, 0.941, 0.35, navy],
    [0.277, 0.992, 0.985, 0.8, red],
    [0.369, 1, 0.997, 0.97, red],
    [0.389, 1.018, 1, 1, cream],
    [0.491, 1.012, 1, 1, cream],
    [0.495, 1.033, 1.009, 1, navy],
    [0.541, 1.033, 1.009, 1, navy],
    [0.555, 1.009, 1, 1, navy],
    [0.555, 0.89, 0.941, 1, 0xb16c37],
    [0.53, 0.89, 0.941, 1, 0x854627],
    [0.334, 0.845, 0.903, 0, cream],
    [0.334, 0, 0, 0, 0xe8a85f],
  ]
  let prev: number[] = []
  for (const [y, width, length, bend, col] of profile) {
    const ring = hull.flatMap(([x, z, rise]) => [x * width, y + rise * bend, z * length])
    if (prev.length) {
      const n = hull.length,
        triangles: number[] = []
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        if (width !== 0) triangles.push(i, n + i, n + j, i, n + j, j)
        else triangles.push(i, n + i, j)
      }
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(prev.concat(ring), 3))
      g.setIndex(triangles)
      g.computeVertexNormals()
      b.add(g, I, col)
    }
    prev = ring
  }
  for (let i = 0; i < 5; i++) {
    b.put('box', 0xbc773e, (i - 2) * 0.138, 0.334, 0.701, 0.009, 0.006, 0.641 - Math.abs(i - 2) * 0.128)
  }
}

function buildBoat() {
  const b = new Batch()
  paintHull(b)
  b.put('bevel', navy, 0, 0.418, -0.287, 0.898, 0.185, 0.971)
  b.put('bevel', cream, 0, 0.786, -0.287, 0.835, 0.734, 0.894)
  b.put('bevel', navy, 0, 0.774, -0.287, 0.851, 0.052, 0.916)
  b.put('bevel', cream, 0, 1.158, -0.287, 0.968, 0.075, 1.034)
  b.put('bevel', red, 0, 1.217, -0.287, 0.99, 0.105, 1.056)
  b.put('bevel', 0xf75a2d, 0, 1.27, -0.287, 0.895, 0.043, 0.965)

  // Paired front windscreens, quarter lights and suspended rubber fenders.
  const glass = 0x278296,
    frame = 0x15344a
  for (const s of [-1, 1]) {
    b.put('bevel', frame, s * 0.173, 0.96, 0.162, 0.312, 0.294, 0.033)
    b.put('bevel', glass, s * 0.173, 0.967, 0.178, 0.254, 0.215, 0.013)
    b.put('box', 0x8cdfdf, s * 0.173 - 0.048, 0.971, 0.187, 0.041, 0.219, 0.005, 0, 0, -0.39)
    b.put('bevel', frame, s * 0.173, 0.96, -0.73, 0.312, 0.294, 0.033)
    for (const z of [-0.462, -0.115]) {
      b.put('bevel', frame, s * 0.418, 0.96, z, 0.026, 0.294, 0.305)
      b.put('bevel', glass, s * 0.433, 0.967, z, 0.012, 0.218, 0.248)
      b.put('box', 0x8cdfdf, s * 0.441, 0.967, z - 0.024, 0.005, 0.224, 0.036, 0.0, 0.41)
    }
    for (const z of [-0.74, 0.307]) {
      const x = z < 0 ? 0.601 : 0.617
      b.put(new T.TorusGeometry(0.11, 0.047, 7, 16), 0x212835, x * s, 0.286, z, 1, 1, 1, Math.PI / 2)
      for (const d of [-1, 1]) {
        b.beam([s * x, 0.39, z + d * 0.05], [s * (x - 0.027), 0.57, z + d * 0.054], 0.021, rope, true)
      }
    }
    // Curved handrail and stainless steel bow stanchions.
    const rail: XYZ[] = []
    for (const i of [8, 10, 12]) {
      const [x, z, rise] = halfHull[i]
      const top: XYZ = [s * x * 0.945, 0.741 + rise, z * 0.966]
      rail.push(top)
      if (i !== 12 || s === 1) b.beam([top[0], 0.54 + rise, top[2]], top, 0.029, cream, true)
    }
    cord(b, rail, 0.019, cream)
  }
  lifebuoy(b, 0, 0.648, 0.204, 0.151)
  // Foredeck catch box with a pair of little silver fish.
  b.put('bevel', 0x27868b, 0.095, 0.417, 0.661, 0.495, 0.151, 0.323)
  b.put('bevel', 0x80cec4, 0.095, 0.495, 0.661, 0.506, 0.039, 0.334)
  b.put('box', 0x235066, 0.095, 0.516, 0.661, 0.425, 0.012, 0.273)
  for (const s of [-1, 1]) {
    const z = 0.662 + s * 0.058
    b.put('blob', s < 0 ? 0xc2e9e9 : 0x79c6d6, 0.095 + s * 0.021, 0.545, z, 0.14, 0.044, 0.052)
    b.put('cone', 0x5792ac, 0.095 - s * 0.132, 0.545, z, 0.052, 0.077, 0.049, 0, 0, (-s * Math.PI) / 2)
    b.put('detail', navy, 0.095 + s * 0.115, 0.573, z + 0.014, 0.013, 0.013, 0.013)
  }
  coil(b, -0.217, 0.334, 0.94, 0.096)
  b.put('bevel', endGrain, 0, 0.427, -1.003, 0.691, 0.08, 0.23)
  // Short mast, roof vent, running lights and a brass foghorn.
  b.put('tube', navy, -0.142, 1.356, -0.436, 0.084, 0.144, 0.084)
  b.put('tube', 0xe8a856, -0.142, 1.631, -0.436, 0.032, 0.647, 0.032)
  b.put('blob', brass, -0.142, 1.986, -0.436, 0.058, 0.058, 0.058)
  b.put('tube', navy, 0.24, 1.401, -0.576, 0.088, 0.251, 0.088)
  b.put('tube', red, 0.24, 1.492, -0.576, 0.094, 0.069, 0.094)
  b.put('tube', navy, 0.24, 1.547, -0.576, 0.109, 0.047, 0.109)
  b.put('tube', navy, 0, 1.314, 0.046, 0.086, 0.07, 0.086)
  b.put('blob', brass, 0, 1.369, 0.046, 0.072, 0.089, 0.072)
  b.put('tube', navy, -0.244, 1.335, -0.042, 0.022, 0.13, 0.022)
  b.put(new T.CylinderGeometry(0.069, 0.024, 0.191, 10), brass, -0.244, 1.403, 0.017, 1, 1, 1, 0, Math.PI / 2)
  b.put('tube', oak, -0.244, 1.403, 0.115, 0.049, 0.008, 0.049, 0, Math.PI / 2)
  return b.mesh(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.65 }))
}

function pennant() {
  const cloth = new T.BufferGeometry()
  cloth.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [
        0, 0, 0, 0, -0.259, 0, 0.185, -0.04, 0.056, 0.182, -0.22, 0.056, 0.332, -0.03, -0.013, 0.33, -0.141,
        -0.013, 0.54, -0.061, 0.027,
      ],
      3,
    ),
  )
  cloth.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6])
  cloth.computeVertexNormals()
  const flag = new T.Mesh(cloth, new T.MeshStandardMaterial({ color: 0xff4022, side: T.DoubleSide }))
  flag.position.set(-0.142, 1.929, -0.436)
  flag.castShadow = true
  return flag
}

export function createHarbour() {
  const root = new T.Group()
  const moving = new T.Group()
  moving.userData.dynamic = true
  root.add(buildPier(), moving)
  const boat = buildBoat(),
    flag = pennant()
  boat.add(flag)
  moving.add(boat)

  // These two short hawsers are anchored at the posts. Aim their local +Z
  // at the moving boat's cleats, preserving rope thickness and slack.
  const lines = [
    { post: postZ[2], cleat: v(-0.557, 0.564, -0.802) },
    { post: postZ[3], cleat: v(-0.492, 0.595, 0.667) },
  ].map(({ post, cleat }) => {
    const b = new Batch()
    cord(
      b,
      [
        [0, 0, 0],
        [0, -0.117, 0.5],
        [0, 0, 1],
      ],
      0.017,
      rope,
    )
    const line = b.mesh()
    line.position.set(postX, 0.845, post)
    moving.add(line)
    return { line, cleat }
  })

  const end = new T.Vector3(),
    orient = new T.Matrix4(),
    up = v(0, 1, 0)
  function update(time: number) {
    const slow = time * 1.14,
      swell = time * 1.72
    boat.position.set(
      1.738 + 0.016 * Math.sin(slow),
      0.034 * Math.sin(swell) + 0.009 * Math.sin(slow),
      3.22 + 0.016 * Math.cos(slow),
    )
    boat.rotation.set(
      0.022 * Math.sin(swell + 0.8),
      0.065 + 0.017 * Math.cos(slow * 0.64),
      0.034 * Math.cos(swell + 0.35),
      'YXZ',
    )
    flag.rotation.y = 0.12 + 0.19 * Math.sin(time * 2.9)
    flag.rotation.z = 0.07 * Math.sin(time * 3.4)
    boat.updateMatrix()
    for (const { line, cleat } of lines) {
      end.copy(cleat).applyMatrix4(boat.matrix)
      line.scale.z = line.position.distanceTo(end)
      line.quaternion.setFromRotationMatrix(orient.lookAt(end, line.position, up))
    }
  }
  update(0)
  return { root, update, boat }
}
