import { fineModels } from './base'
import { perform } from './work'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

import { jobs, type Role } from '../jobs'
import { islandHat, islandOutfit, islandProp, fabrics } from './costumes'

type Costume = import('../bookmarks').Resident
type Paint = THREE.ColorRepresentation
type Point = [number, number, number]

const cream = '#fff3d4'
const scarlet = '#de4534'
const honey = '#ffbd37'
const navy = '#254064'
const leather = '#844323'

function colors(role: Role) {
  return role in palette ? palette[role as keyof typeof palette] : fabrics[jobs[role].island]
}

const palette = {
  farmer: { skin: '#ffb57d', hair: '#713d23', pants: '#386987', trim: scarlet },
  baker: { skin: '#ffcea2', hair: '#b95a28', pants: '#674838', trim: scarlet },
  sailor: { skin: '#e79965', hair: '#37222a', pants: navy, trim: cream },
  postman: { skin: '#ffc292', hair: '#4d3023', pants: '#303c5c', trim: honey },
  gardener: { skin: '#ffbe94', hair: '#8f4026', pants: '#457461', trim: cream },
}

// Model pieces in the same rest pose. Each moving joint gets one vertex-coloured mesh.
export class Pieces {
  constructor(private simple = false) {}
  private parts: THREE.BufferGeometry[] = []

  add(g: THREE.BufferGeometry, paint: Paint, x = 0, y = 0, z = 0) {
    g.translate(x, y, z)
    g.deleteAttribute('uv')
    const color = new THREE.Color(paint)
    const rgb = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i)
    g.setAttribute('color', new THREE.BufferAttribute(rgb, 3))
    this.parts.push(g)
  }

  oval(
    paint: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    roll = 0,
    yaw = 0,
    n = 10,
  ) {
    const small = Math.max(w, h, d) < 0.08
    const limit = small ? 6 : 12
    let segments = this.simple ? 6 : Math.min(n, limit)
    if (fineModels) segments = this.simple ? limit : small ? 10 : Math.min(28, n * 2)
    const g = new THREE.SphereGeometry(1, segments, Math.ceil(segments * 0.65))
    g.scale(w, h, d).rotateZ(roll).rotateY(yaw)
    this.add(g, paint, x, y, z)
  }

  profile(paint: Paint, rings: [number, number][], depth = 0.91, x = 0, z = 0, n = 12) {
    const path = rings.map(([radius, y]) => new THREE.Vector2(radius, y))
    const segments = (this.simple ? 6 : n) * (fineModels ? 2 : 1)
    this.add(new THREE.LatheGeometry(path, segments).scale(1, 1, depth), paint, x, 0, z)
  }

  line(paint: Paint, radius: number, from: Point, to: Point, round = false) {
    const a = new THREE.Vector3(...from)
    const delta = new THREE.Vector3(...to).sub(a)
    const middle = a.addScaledVector(delta, 0.5)
    const length = delta.length()
    const g = round
      ? new THREE.CapsuleGeometry(
          radius,
          length,
          this.simple ? 1 : fineModels ? 3 : 2,
          this.simple ? 4 : fineModels ? 12 : 8,
        )
      : new THREE.CylinderGeometry(radius, radius, length, fineModels ? 12 : 7)
    g.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize()),
    )
    this.add(g, paint, middle.x, middle.y, middle.z)
  }

  finish(material: THREE.Material, x: number, y: number, z: number) {
    const g = mergeGeometries(this.parts).translate(-x, -y, -z)
    const mesh = new THREE.Mesh(g, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
}

function headwear(head: Pieces, { role, hat }: Costume) {
  const edge = new THREE.Color(hat).multiplyScalar(0.7)
  if (jobs[role].island) return islandHat(head, role, hat)
  switch (role) {
    case 'farmer':
      head.profile(
        hat,
        [
          [0, 0.844],
          [0.255, 0.844],
          [0.335, 0.827],
          [0.35, 0.839],
          [0.343, 0.856],
          [0.265, 0.88],
          [0.218, 0.885],
          [0.193, 0.975],
          [0.151, 1.017],
          [0.081, 1.027],
          [0, 1.027],
        ],
        0.95,
        0,
        0,
        22,
      )
      head.profile(
        scarlet,
        [
          [0.222, 0.879],
          [0.221, 0.897],
          [0.212, 0.93],
        ],
        0.95,
      )
      head.profile(
        edge,
        [
          [0.35, 0.837],
          [0.351, 0.846],
          [0.346, 0.852],
        ],
        0.95,
        0,
        0,
        22,
      )
      head.oval(scarlet, 0.193, 0.908, 0.098, 0.036, 0.028, 0.023)
      break
    case 'baker':
      head.profile(hat, [
        [0, 0.824],
        [0.217, 0.824],
        [0.23, 0.84],
        [0.222, 0.936],
        [0, 0.957],
      ])
      head.profile(edge, [
        [0.231, 0.84],
        [0.231, 0.856],
      ])
      for (let i = 0; i < 7; i++) {
        const a = (2 * Math.PI * i) / 7
        head.oval(
          hat,
          0.15 * Math.sin(a),
          0.979 + 0.012 * Math.cos(a * 2),
          0.136 * Math.cos(a),
          0.116,
          0.115,
          0.109,
        )
      }
      head.oval(hat, 0, 1.009, 0, 0.156, 0.109, 0.15)
      break
    case 'sailor':
      head.profile(hat, [
        [0, 0.836],
        [0.206, 0.836],
        [0.25, 0.913],
        [0.258, 0.948],
        [0.235, 0.981],
        [0.136, 1.002],
        [0, 1.008],
      ])
      head.profile(navy, [
        [0.219, 0.837],
        [0.234, 0.884],
        [0.232, 0.901],
      ])
      head.oval(honey, 0, 0.871, 0.21, 0.027, 0.026, 0.008)
      head.oval(scarlet, 0, 1.017, 0, 0.053, 0.047, 0.053)
      for (const s of [-1, 1]) {
        head.line(navy, 0.023, [0, 0.869, -0.19], [s * 0.081, 0.719, -0.258], true)
      }
      break
    case 'postman':
      head.oval('#392f32', 0, 0.839, 0.141, 0.213, 0.022, 0.17, 0, 0, 16)
      head.profile(hat, [
        [0, 0.832],
        [0.211, 0.832],
        [0.239, 0.898],
        [0.273, 0.946],
        [0.256, 0.99],
        [0.208, 1.005],
        [0, 1.017],
      ])
      head.profile(edge, [
        [0.218, 0.834],
        [0.241, 0.9],
      ])
      head.profile(honey, [
        [0.227, 0.849],
        [0.23, 0.863],
      ])
      head.oval(honey, 0, 0.934, 0.243, 0.041, 0.04, 0.016)
      break
    case 'gardener':
      head.profile(edge, [
        [0, 0.823],
        [0.222, 0.829],
        [0.229, 0.867],
      ])
      head.oval(hat, 0.026, 0.914, -0.025, 0.276, 0.111, 0.253, -0.16, 0, 16)
      head.oval(hat, 0.059, 1.019, -0.034, 0.024, 0.027, 0.024)
      for (let i = 0; i < 5; i++) {
        const a = (2 * Math.PI * i) / 5
        head.oval(
          cream,
          -0.144 + 0.037 * Math.sin(a),
          0.92 + 0.037 * Math.cos(a),
          0.175 + 0.02 * Math.sin(a),
          0.023,
          0.024,
          0.021,
          0,
          0,
          7,
        )
      }
      head.oval(honey, -0.144, 0.92, 0.191, 0.025, 0.025, 0.02)
      break
  }
}

function face(head: Pieces, eyes: Pieces, config: Costume) {
  const { role, hair = colors(role).hair, skin = colors(role).skin } = config
  if (config.style === 'bun') head.oval(hair, 0, 0.89, -0.2, 0.145, 0.14, 0.14)
  if (config.accessory === 'bow')
    for (const s of [-1, 1]) head.oval(config.coat, s * 0.05, 0.555, 0.165, 0.06, 0.04, 0.03)
  if (config.accessory === 'glasses') {
    head.line(navy, 0.008, [-0.04, 0.71, 0.244], [0.04, 0.71, 0.244], true)
    for (const s of [-1, 1])
      for (let j = 0; j < 12; j++) {
        const pt = (i: number): Point => [
          s * 0.09 + 0.064 * Math.cos((i * Math.PI) / 6),
          0.71 + 0.056 * Math.sin((i * Math.PI) / 6),
          0.244,
        ]
        head.line(navy, 0.007, pt(j), pt(j + 1), true)
      }
  }

  head.oval(hair, 0, 0.729, -0.04, 0.252, 0.222, 0.21, 0, 0, 16)
  head.oval(skin, 0, 0.701, 0.018, 0.247, 0.214, 0.215, 0, 0, 18)
  for (const s of [-1, 1]) {
    head.oval(skin, s * 0.231, 0.677, 0.022, 0.044, 0.055, 0.043)
    head.oval(hair, s * 0.207, 0.779, 0.075, 0.047, 0.101, 0.056, s * 0.24)
    head.oval('#ff876b', s * 0.146, 0.662, 0.186, 0.041, 0.022, 0.009, 0, s * 0.58)
    eyes.oval('#271e23', s * 0.091, 0.708, 0.217, 0.019, 0.029, 0.012, 0, s * 0.29)
    eyes.oval('#fffce9', s * 0.091 - 0.004, 0.718, 0.227, 0.005, 0.006, 0.004, 0, 0, 6)
    if (config.style === 'braids' || (!config.style && role === 'gardener')) {
      head.oval(hair, s * 0.221, 0.616, -0.056, 0.074, 0.1, 0.085, s * 0.28)
      head.oval(honey, s * 0.24, 0.552, -0.056, 0.055, 0.029, 0.061)
      head.oval(hair, s * 0.256, 0.509, -0.061, 0.051, 0.057, 0.063, s * 0.48)
    }
  }
  const side = role === 'baker' || role === 'postman' ? 1 : -1
  head.oval(hair, side * 0.106, 0.822, 0.157, 0.102, 0.044, 0.045, -side * 0.35)
  head.oval(hair, -side * 0.092, 0.832, 0.161, 0.085, 0.034, 0.032, side * 0.28)
  head.oval('#f29268', 0, 0.679, 0.23, 0.017, 0.013, 0.011)
  for (const s of [-1, 1]) {
    head.line(
      '#873831',
      0.005,
      [0, 0.64, 0.225],
      [
        s * (config.expression === 'smile' ? 0.043 : 0.024),
        config.expression === 'smile' ? 0.66 : 0.649,
        0.224,
      ],
      true,
    )
  }
}

function outfit(body: Pieces, { role, coat }: Costume) {
  const { trim, pants } = colors(role)
  body.oval(pants, 0, 0.228, 0, 0.162, 0.08, 0.113)
  body.profile(
    coat,
    [
      [0, 0.214],
      [0.164, 0.214],
      [0.184, 0.242],
      [0.176, 0.364],
      [0.164, 0.414],
      [0.121, 0.484],
      [0.073, 0.506],
      [0, 0.507],
    ],
    0.78,
  )
  body.profile(
    trim,
    [
      [0.096, 0.46],
      [0.144, 0.482],
      [0.13, 0.512],
      [0.098, 0.521],
    ],
    0.95,
  )
  if (jobs[role].island) return islandOutfit(body, role)
  if (role === 'farmer' || role === 'gardener') {
    body.profile(
      pants,
      [
        [0.164, 0.207],
        [0.19, 0.224],
        [0.186, 0.297],
      ],
      0.805,
    )
    body.add(new THREE.BoxGeometry(0.196, 0.118, 0.043), pants, 0, 0.336, 0.128)
    for (const s of [-1, 1]) {
      body.line(pants, 0.019, [s * 0.08, 0.39, 0.134], [s * 0.12, 0.469, 0.056], true)
      body.oval(honey, s * 0.08, 0.383, 0.151, 0.015, 0.015, 0.008)
    }
  } else if (role === 'baker') {
    body.profile(
      cream,
      [
        [0.178, 0.205],
        [0.197, 0.23],
        [0.184, 0.312],
      ],
      0.814,
    )
    body.oval(cream, 0, 0.347, 0.122, 0.111, 0.116, 0.039)
    body.oval(scarlet, 0, 0.448, 0.135, 0.026, 0.062, 0.025, -0.32)
  } else if (role === 'postman') {
    body.line(leather, 0.027, [-0.143, 0.444, 0.087], [0.005, 0.373, 0.151], true)
    body.line(leather, 0.027, [0.005, 0.373, 0.151], [0.181, 0.277, 0.112], true)
    body.line(leather, 0.027, [-0.143, 0.444, -0.079], [0.005, 0.373, -0.146], true)
    body.line(leather, 0.027, [0.005, 0.373, -0.146], [0.181, 0.277, -0.136], true)
    body.add(new THREE.BoxGeometry(0.104, 0.153, 0.213), leather, 0.172, 0.252, -0.015)
    body.add(new THREE.BoxGeometry(0.117, 0.067, 0.223), '#b56534', 0.18, 0.297, -0.015)
    body.oval(honey, 0.239, 0.267, -0.015, 0.011, 0.021, 0.022)
  } else {
    for (const s of [-1, 1]) {
      body.line(cream, 0.021, [s * 0.12, 0.469, 0.079], [0, 0.393, 0.141], true)
    }
    body.oval(scarlet, 0, 0.365, 0.148, 0.023, 0.061, 0.019, -0.25)
    body.profile(
      cream,
      [
        [0.186, 0.248],
        [0.185, 0.27],
      ],
      0.79,
    )
  }
}

function produceBasket(body: Pieces, gardener: boolean) {
  body.profile(
    '#b7682f',
    [
      [0, 0.18],
      [0.105, 0.18],
      [0.148, 0.306],
      [0, 0.306],
    ],
    0.78,
    0,
    0.225,
    12,
  )
  body.profile(
    '#efab52',
    [
      [0.145, 0.28],
      [0.154, 0.292],
      [0.152, 0.316],
      [0.124, 0.316],
    ],
    0.78,
    0,
    0.225,
    12,
  )
  if (gardener) {
    for (const s of [-1, 0, 1]) {
      body.oval(s ? scarlet : honey, 0.079 * s, 0.34, 0.254 - 0.05 * Math.abs(s), 0.059, 0.056, 0.059)
      body.oval('#71a538', 0.078 * s + 0.018, 0.392, 0.257 - 0.05 * Math.abs(s), 0.031, 0.014, 0.017, 0.51)
    }
  } else {
    for (let i = -2; i <= 2; i++) {
      const base = i * 0.041
      const tip = 0.477 - 0.02 * Math.abs(i)
      body.line('#eaa32e', 0.01, [base, 0.297, 0.238], [1.35 * base, tip, 0.249])
      body.oval('#ffcf48', 1.38 * base, tip - 0.038, 0.25, 0.034, 0.08, 0.035, -i * 0.18)
      for (const s of [-1, 1]) {
        body.oval(
          '#ffe774',
          1.35 * base + s * 0.013,
          tip - 0.05,
          0.275,
          0.014,
          0.035,
          0.013,
          -s * 0.44 - i * 0.18,
          0,
          6,
        )
      }
    }
  }
}

function prop(arm: Pieces, role: Role) {
  if (jobs[role].island) return islandProp(arm, role)
  if (role === 'baker') {
    arm.oval('#d57c27', 0.273, 0.377, 0.179, 0.067, 0.218, 0.065, -0.43, 0, 14)
    for (let i = 0; i < 3; i++) {
      arm.oval(
        '#ffe3a2',
        0.274 + i * 0.025,
        0.385 + i * 0.056,
        0.239 - i * i * 0.004,
        0.041,
        0.012,
        0.009,
        -0.1,
      )
    }
  } else if (role === 'sailor') {
    for (let i = 0; i < 8; i++) {
      const segment = new THREE.TorusGeometry(0.117, 0.037, 6, 5, Math.PI / 4)
      segment.rotateZ((i * Math.PI) / 4).rotateY(1.05)
      arm.add(segment, i % 2 ? scarlet : cream, 0.296, 0.214, 0.067)
    }
  } else if (role === 'postman') {
    arm.add(new THREE.BoxGeometry(0.182, 0.123, 0.018), cream, -0.243, 0.364, 0.194)
    for (const s of [-1, 1]) {
      arm.line('#d69a58', 0.005, [-0.243 + s * 0.089, 0.422, 0.204], [-0.243, 0.356, 0.204])
    }
    arm.oval(scarlet, -0.243, 0.356, 0.206, 0.021, 0.021, 0.007)
  }
}

export function createPerson(config: Costume, simple = false) {
  const { role, coat } = config
  const { skin = colors(role).skin } = config
  const { pants } = colors(role)
  const basket = role === 'farmer' || role === 'gardener'
  const root = new THREE.Group()
  root.name = role
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 })
  const bodyParts = new Pieces(simple)
  const headParts = new Pieces(simple)
  const eyeParts = new Pieces(simple)
  face(headParts, eyeParts, config)
  if (config.headgear === 'cap') {
    headParts.oval(config.hat, 0, 0.89, 0, 0.269, 0.137, 0.237)
    headParts.oval(config.hat, 0, 0.861, 0.2, 0.216, 0.021, 0.15)
  } else if (config.headgear !== 'bare') headwear(headParts, config)
  outfit(bodyParts, config)
  if (basket) produceBasket(bodyParts, role === 'gardener')

  const body = bodyParts.finish(material, 0, 0.35, 0)
  const head = headParts.finish(material, 0, 0.702, 0)
  const eyes = eyeParts.finish(material, 0, 0.708, 0)
  eyes.position.y -= head.position.y
  head.position.y -= body.position.y
  root.add(body)
  body.add(head)
  head.add(eyes)

  const limbs = [-1, 1].map((s) => {
    const legParts = new Pieces(simple)
    legParts.line(pants, 0.064, [s * 0.077, 0.105, 0], [s * 0.077, 0.204, 0], true)
    legParts.oval('#563128', s * 0.077, 0.058, 0.024, 0.077, 0.058, 0.109)
    if (fineModels) {
      legParts.oval('#382522', s * 0.077, 0.022, 0.026, 0.078, 0.022, 0.109)
      for (const z of [0.069, 0.092])
        legParts.line(
          cream,
          0.006,
          [s * 0.077 - 0.034, 0.122 - z * 0.29, z],
          [s * 0.077 + 0.034, 0.122 - z * 0.29, z],
          true,
        )
    }
    const leg = legParts.finish(material, s * 0.077, 0.21, 0)
    root.add(leg)

    const armParts = new Pieces(simple)
    const loaded = basket || s === (role === 'postman' ? -1 : 1)
    const shoulder: Point = [s * 0.155, 0.426, 0]
    const hand: Point = basket
      ? [s * 0.165, 0.302, 0.198]
      : loaded
        ? [s * 0.247, 0.319, role === 'sailor' ? 0.079 : role === 'baker' ? 0.225 : 0.17]
        : role === 'postman'
          ? [0.258, 0.248, 0.097]
          : [s * 0.21, 0.226, 0.023]
    armParts.line(coat, 0.064, shoulder, [hand[0], hand[1] + 0.035, hand[2] * 0.74], true)
    if (loaded && !basket) prop(armParts, role)
    armParts.oval(skin, ...hand, 0.056, 0.057, 0.058)
    const arm = armParts.finish(material, ...shoulder)
    arm.position.y -= body.position.y
    body.add(arm)
    return { leg, arm, loaded, s }
  })

  const phase = Math.random() * 2 * Math.PI
  function animate(time: number, walk: number, liftOff = 0, roll = 0, squash = 0, greet = false) {
    const t = time + phase
    const stride = 9.2 * time + phase
    const swing = walk * Math.sin(stride)
    const lift = walk * Math.cos(stride)
    const breath = Math.sin(t * 2.7)
    body.position.y = 0.35 + 0.004 * breath + 0.014 * lift * lift
    body.rotation.x = 0
    body.rotation.z = 0.012 * Math.sin(1.6 * t) + 0.038 * swing
    body.rotation.y = 0.095 * swing
    body.position.y -= 0.055 * squash
    body.rotation.z -= 0.18 * roll
    // Look up slightly toward the camera. The idle head turn is independent of the gait.
    head.rotation.x = -0.208 + 0.025 * Math.sin(t * 2.2) + 0.018 * lift
    head.rotation.y = 0.19 * Math.sin(t * 1.1) - 0.081 * swing
    head.rotation.z = 0.043 * Math.cos(t * 1.47) - 0.022 * swing
    head.rotation.z -= roll * 0.34
    head.rotation.x -= liftOff * 0.18
    eyes.scale.y =
      config.expression === 'sleep'
        ? 0.12
        : liftOff > 0.3
          ? 1.16
          : Math.min(1, 0.08 + 14 * Math.abs((t % 4.1) - 2))
    for (const { leg, arm, loaded, s } of limbs) {
      const kick = Math.sin(t * 14 + s * 1.55)
      leg.rotation.x = -0.52 * s * swing + liftOff * (0.48 * kick - 0.24)
      leg.rotation.z = s * (liftOff * (0.28 + 0.15 * kick) + 0.22 * squash)
      if (!liftOff && walk < 0.15) {
        const wave =
          config.action === 'wave' || (greet && config.action === 'auto') || (greet && !config.action)
        const work =
          config.action === 'work' || (!wave && config.action !== 'rest' && Math.sin(t * 0.84) > 0.15)
        if (wave && s === -1) {
          arm.rotation.z = -2.22 + 0.27 * Math.sin(t * 8)
          arm.rotation.x = -0.3
        } else if (work) {
          perform(role, t, s, arm.rotation, body.rotation)
        }
      }
      // Compensate for the support height of a rolling ellipsoid shoe.
      const sin = Math.sin(leg.rotation.x)
      const cos = Math.cos(leg.rotation.x)
      const ground = 0.152 * cos + 0.024 * sin + Math.hypot(0.058 * cos, 0.109 * sin)
      leg.position.y = ground + 0.038 * Math.max(0, s * lift)
      arm.rotation.z = s * liftOff * (1.72 + 0.42 * Math.sin(t * 12 + s)) - roll * 0.3
      arm.rotation.x = -0.2 * liftOff + (loaded ? 0.035 : 0.49) * s * swing + 0.022 * breath
    }
  }
  animate(0, 0)
  return { root, animate }
}
