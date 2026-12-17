import * as T from 'three'
import { jobs, type Role } from '../jobs'
import type { Pieces } from './person'

const gold = '#ffbd37',
  white = '#fff6db',
  red = '#ee4138',
  ink = '#253353'
const wood = '#97512e',
  mint = '#42e5d6',
  pink = '#ff8cb4',
  leaf = '#55ab48'
export const fabrics: Record<number, { skin: string; hair: string; pants: string; trim: string }> = {
  1: { skin: '#ffbf93', hair: '#402331', pants: '#653654', trim: white },
  2: { skin: '#d98a54', hair: '#50261a', pants: '#184d70', trim: white },
  3: { skin: '#ffc79c', hair: '#9e4727', pants: ink, trim: '#ffca42' },
  4: { skin: '#b9693a', hair: '#37212b', pants: '#602447', trim: gold },
  5: { skin: '#ffb698', hair: '#493176', pants: '#282556', trim: gold },
}

function flower(p: Pieces, x: number, y: number, z: number, color: string, r = 0.04) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4
    p.oval(color, x - Math.sin(a) * r, y + Math.cos(a) * r, z, r * 0.69, r, r * 0.5, a)
  }
  p.oval(gold, x, y, z + 0.018, r * 0.63, r * 0.63, 0.018)
}

function diamond(p: Pieces, x: number, y: number, z: number, color: string, size: number) {
  p.add(
    new T.LatheGeometry(
      [new T.Vector2(0, -size * 1.35), new T.Vector2(size * 0.82, 0), new T.Vector2(0, size * 1.35)],
      5,
    ),
    color,
    x,
    y,
    z,
  )
}

function star(p: Pieces, x: number, y: number, z: number, r: number) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4
    p.add(
      new T.ConeGeometry(r * 0.44, r * 0.87, 5).rotateZ(a),
      gold,
      x - Math.sin(a) * r * 0.55,
      y + Math.cos(a) * r * 0.55,
      z,
    )
  }
  p.oval('#ffdf53', x, y, z, r * 0.52, r * 0.52, r * 0.35)
}

export function islandHat(h: Pieces, role: Role, hat: string) {
  const dark = new T.Color(hat).multiplyScalar(0.48)
  const dome = (height = 1, top = 0.12) =>
    h.profile(hat, [
      [0, 0.83],
      [0.238, 0.83],
      [0.246, 0.875],
      [0.224, height - 0.048],
      [top, height],
      [0, height + 0.01],
    ])
  const brim = (radius: number, color: T.ColorRepresentation = hat) =>
    h.profile(
      color,
      [
        [0, 0.834],
        [radius, 0.83],
        [radius, 0.855],
        [0.21, 0.872],
      ],
      0.95,
      0,
      0,
      18,
    )
  const band = (color: T.ColorRepresentation) =>
    h.profile(color, [
      [0.245, 0.84],
      [0.25, 0.875],
      [0.242, 0.898],
    ])
  const goggles = (lens: string) => {
    band(ink)
    for (const s of [-1, 1]) {
      h.oval(ink, s * 0.096, 0.889, 0.207, 0.103, 0.071, 0.046, 0, s * 0.32)
      h.oval(lens, s * 0.096, 0.889, 0.223, 0.09, 0.055, 0.04, 0, s * 0.32)
      h.oval(white, s * 0.096 - 0.029, 0.909, 0.26, 0.023, 0.009, 0.006, 0.6)
    }
  }
  switch (role) {
    case 'florist':
    case 'dancer':
    case 'tea':
      for (const s of [-1, 1]) {
        h.oval('#402331', s * 0.195, 0.705, -0.088, 0.091, 0.149, 0.106)
        h.oval(hat, s * 0.194, 0.916, -0.05, 0.102, 0.107, 0.099)
      }
      band(hat)
      if (role === 'tea') {
        h.oval(hat, 0, 0.947, -0.076, 0.22, 0.07, 0.159)
        for (const s of [-1, 1]) h.oval(leaf, s * 0.043, 1.03, 0, 0.033, 0.08, 0.028, -s * 0.85)
      } else if (role === 'dancer') {
        h.line(gold, 0.012, [-0.29, 0.89, 0], [0.31, 1.01, 0])
        flower(h, 0.205, 0.937, 0.107, white)
        for (const x of [0.264, 0.293]) h.line(gold, 0.012, [x, 0.94, 0.068], [x, 0.774, 0.068], true)
      } else
        for (let i = -2; i <= 2; i++)
          flower(h, i * 0.093, 0.94 - 0.017 * i * i, 0.195 - 0.017 * i * i, i % 2 ? white : hat, 0.036)
      break
    case 'keeper':
      h.profile(
        hat,
        [
          [0, 0.834],
          [0.35, 0.834],
          [0.35, 0.852],
          [0.066, 1.043],
          [0, 1.052],
        ],
        0.96,
        0,
        0,
        18,
      )
      h.oval(red, 0, 1.05, 0, 0.052, 0.025, 0.052)
      break
    case 'lantern':
    case 'potter':
    case 'surfer':
      band(hat)
      for (const s of [-1, 1]) h.oval(hat, s * 0.07, 0.922, -0.19, 0.106, 0.05, 0.056, s * 0.55)
      if (role === 'surfer') {
        for (let i = -2; i <= 2; i++)
          h.oval('#d58131', i * 0.077, 0.948 - 0.014 * i * i, 0.078, 0.073, 0.102, 0.103, -0.42)
      } else h.oval(role === 'lantern' ? red : gold, 0, 0.87, 0.221, 0.042, 0.042, 0.015)
      break
    case 'lifeguard':
    case 'juicer':
      dome()
      h.oval(hat, 0, 0.845, 0.167, 0.238, 0.024, 0.174)
      if (role === 'juicer') flower(h, -0.16, 0.942, 0.139, red)
      else {
        for (const a of [0, Math.PI / 2])
          h.add(new T.BoxGeometry(0.033, 0.104, 0.021).rotateZ(a), white, 0, 0.917, 0.211)
      }
      break
    case 'diver':
      dome()
      goggles('#349ed8')
      h.line(ink, 0.024, [0.246, 0.68, 0.01], [0.279, 1.014, 0.01], true)
      h.line(gold, 0.032, [0.279, 1, 0.01], [0.287, 1.069, 0.01])
      break
    case 'beacon':
      dome(1.014, 0.164)
      brim(0.305)
      band(dark)
      break
    case 'skier':
    case 'angler':
    case 'sculptor':
      dome(1.04)
      band(white)
      h.oval(white, 0, 1.075, 0, 0.069, 0.069, 0.069)
      if (role === 'skier') goggles('#ff9335')
      else if (role === 'angler') {
        for (const s of [-1, 1]) h.oval(hat, s * 0.233, 0.75, 0, 0.066, 0.12, 0.099)
      } else diamond(h, 0, 0.9, 0.221, mint, 0.052)
      break
    case 'logger':
      dome(1.006, 0.17)
      h.oval(white, 0, 0.884, 0.198, 0.205, 0.073, 0.052)
      for (const s of [-1, 1]) h.oval(hat, s * 0.241, 0.762, 0.003, 0.065, 0.143, 0.126)
      break
    case 'ranger':
    case 'explorer':
      dome(1.045, role === 'ranger' ? 0.125 : 0.065)
      brim(0.329)
      band(wood)
      if (role === 'ranger') star(h, 0, 0.915, 0.226, 0.069)
      else h.oval(hat, 0, 1.061, 0, 0.046, 0.023, 0.046)
      break
    case 'caravan':
    case 'jeweler':
      dome(1.054)
      for (const s of [-1, 1]) {
        h.oval(hat, 0.046 * s, 0.941, 0, 0.235, 0.104, 0.248, s * 0.24)
        if (role === 'caravan') h.oval(hat, s * 0.226, 0.698, -0.097, 0.064, 0.233, 0.123, s * 0.17)
      }
      diamond(h, 0, 0.952, 0.249, role === 'jeweler' ? mint : gold, 0.056)
      break
    case 'spice':
      dome(1.069, 0.186)
      band(gold)
      h.line(ink, 0.018, [0, 1.08, 0], [0.21, 1.05, 0])
      h.line(gold, 0.031, [0.21, 1.05, 0], [0.256, 0.915, 0], true)
      break
    case 'wizard':
      brim(0.346)
      h.profile(hat, [
        [0.25, 0.845],
        [0.214, 0.939],
        [0.126, 1.087],
        [0.071, 1.156],
        [0, 1.188],
      ])
      band(ink)
      star(h, 0, 0.935, 0.21, 0.076)
      break
    case 'astronomer':
      dome(1.112, 0.104)
      band(gold)
      for (const s of [-1, 1]) star(h, s * 0.106, 0.972, 0.207, s === 1 ? 0.06 : 0.036)
      break
    case 'alchemist':
      h.oval(hat, -0.033, 0.94, 0, 0.282, 0.134, 0.251, 0.18)
      goggles(mint)
      break
    case 'miner':
      dome(1.03)
      brim(0.273)
      band(dark)
      h.line(ink, 0.073, [0, 0.929, 0.189], [0, 0.929, 0.251])
      h.line('#fff977', 0.054, [0, 0.929, 0.25], [0, 0.929, 0.268])
      break
    case 'bard':
      h.oval(hat, 0.046, 0.92, 0, 0.292, 0.112, 0.245, -0.17)
      band(dark)
      h.oval(gold, -0.203, 1.012, 0.07, 0.046, 0.151, 0.033, 0.66)
      flower(h, -0.173, 0.883, 0.16, white, 0.027)
      break
  }
}

export function islandOutfit(b: Pieces, role: Role) {
  const id = jobs[role].island
  const { pants, trim } = fabrics[id]
  const belt = (color: string) =>
    b.profile(
      color,
      [
        [0.184, 0.263],
        [0.193, 0.272],
        [0.19, 0.33],
        [0.179, 0.334],
      ],
      0.81,
    )
  switch (id) {
    case 1:
      for (const s of [-1, 1]) b.line(white, 0.016, [s * 0.116, 0.458, 0.105], [-s * 0.052, 0.33, 0.159])
      belt(pants)
      for (const s of [-1, 1]) b.oval(trim, s * 0.069, 0.312, -0.158, 0.085, 0.055, 0.048, s * 0.36)
      flower(b, 0.06, 0.298, 0.151, pink, 0.021)
      break
    case 2:
      if (role === 'diver') {
        for (const s of [-1, 1]) {
          b.line(gold, 0.057, [s * 0.065, 0.239, -0.165], [s * 0.065, 0.43, -0.165], true)
          b.line(ink, 0.023, [s * 0.114, 0.457, 0.072], [s * 0.08, 0.28, 0.132])
        }
        belt(ink)
      } else if (role === 'juicer') {
        b.oval(white, 0, 0.319, 0.121, 0.133, 0.122, 0.041)
        flower(b, 0, 0.337, 0.167, red, 0.029)
      } else {
        for (const s of [-1, 1]) b.line(white, 0.019, [s * 0.115, 0.458, 0.077], [0, 0.38, 0.147])
        b.profile(
          white,
          [
            [0.19, 0.25],
            [0.187, 0.28],
          ],
          0.8,
        )
        if (role === 'surfer') flower(b, -0.084, 0.352, 0.131, gold, 0.024)
      }
      break
    case 3:
      b.profile(
        white,
        [
          [0.166, 0.2],
          [0.196, 0.223],
          [0.187, 0.254],
        ],
        0.84,
      )
      b.oval(gold, 0, 0.46, 0, 0.182, 0.058, 0.164)
      b.oval(gold, -0.074, 0.379, 0.141, 0.04, 0.109, 0.024, -0.31)
      for (const y of [0.302, 0.38]) b.oval(ink, 0.017, y, 0.141, 0.016, 0.016, 0.013)
      break
    case 4:
      for (const s of [-1, 1]) b.line(gold, 0.014, [s * 0.119, 0.457, 0.082], [s * 0.049, 0.326, 0.139])
      belt(pants)
      diamond(b, 0, 0.304, 0.154, mint, 0.031)
      break
    case 5:
      b.profile(
        pants,
        [
          [0.21, 0.185],
          [0.193, 0.276],
          [0.178, 0.32],
        ],
        0.816,
      )
      b.profile(
        gold,
        [
          [0.213, 0.193],
          [0.209, 0.214],
        ],
        0.82,
      )
      for (const s of [-1, 1]) b.line(pants, 0.032, [s * 0.128, 0.446, 0.074], [0, 0.394, 0.131], true)
      star(b, 0, 0.404, 0.173, 0.05)
      break
  }
}

// The right hand closes around (0.247, 0.319, 0.17) in the rest pose.
export function islandProp(p: Pieces, role: Role) {
  const rod = (color = wood) => p.line(color, 0.019, [0.216, 0.164, 0.17], [0.324, 0.645, 0.17], true)
  const jar = (color: string) => {
    p.profile(
      color,
      [
        [0, 0.225],
        [0.076, 0.233],
        [0.102, 0.326],
        [0.093, 0.387],
        [0.055, 0.428],
        [0.056, 0.467],
        [0, 0.467],
      ],
      1,
      0.317,
      0.194,
    )
    p.line(gold, 0.065, [0.317, 0.446, 0.194], [0.317, 0.469, 0.194])
  }
  switch (role) {
    case 'florist':
      for (const i of [-1, 0, 1]) {
        const x = 0.295 + i * 0.09,
          y = 0.55 - Math.abs(i) * 0.068
        p.line(leaf, 0.012, [0.22, 0.215, 0.179], [x, y, 0.247])
        flower(p, x, y, 0.254, i === 0 ? red : i > 0 ? white : pink, 0.044)
      }
      break
    case 'keeper':
    case 'angler':
      p.oval(role === 'keeper' ? white : '#60caf4', 0.318, 0.354, 0.212, 0.08, 0.14, 0.065, -0.29)
      for (const s of [-1, 1])
        p.oval(role === 'keeper' ? red : ink, 0.28 + s * 0.034, 0.194, 0.212, 0.028, 0.072, 0.032, -s * 0.59)
      p.oval(role === 'keeper' ? red : mint, 0.337, 0.39, 0.245, 0.066, 0.044, 0.036)
      p.oval(ink, 0.369, 0.436, 0.256, 0.013, 0.013, 0.009)
      break
    case 'tea':
      p.oval('#87b43a', 0.315, 0.337, 0.216, 0.122, 0.079, 0.087)
      p.line('#87b43a', 0.028, [0.403, 0.33, 0.216], [0.477, 0.403, 0.216])
      p.oval('#406937', 0.315, 0.408, 0.216, 0.082, 0.022, 0.066)
      p.oval(gold, 0.315, 0.435, 0.216, 0.023, 0.022, 0.023)
      p.add(new T.TorusGeometry(0.087, 0.012, 6, 14, Math.PI), wood, 0.312, 0.369, 0.216)
      break
    case 'dancer':
      for (let i = -4; i <= 4; i++) {
        const a = i * 0.24 + 0.32
        const x = 0.248 + 0.206 * Math.sin(a),
          y = 0.32 + 0.206 * Math.cos(a)
        p.line(gold, 0.009, [0.248, 0.32, 0.239], [x, y, 0.24])
        p.oval(i % 2 ? pink : red, x, y, 0.241, 0.044, 0.081, 0.013, -a)
      }
      flower(p, 0.32, 0.506, 0.258, white, 0.021)
      break
    case 'beacon':
    case 'lantern':
      p.line(wood, 0.015, [0.234, 0.29, 0.17], [0.383, 0.516, 0.17])
      p.line(ink, 0.011, [0.383, 0.516, 0.17], [0.383, 0.436, 0.17])
      p.oval(role === 'beacon' ? '#ffeb74' : red, 0.383, 0.333, 0.17, 0.09, 0.122, 0.09)
      for (const y of [0.231, 0.435]) p.line(ink, 0.069, [0.383, y - 0.015, 0.17], [0.383, y + 0.015, 0.17])
      p.line(gold, 0.014, [0.383, 0.223, 0.17], [0.383, 0.143, 0.17])
      break
    case 'lifeguard':
      p.oval(red, 0.31, 0.351, 0.184, 0.081, 0.218, 0.069, -0.35)
      for (const y of [0.275, 0.427])
        p.oval(white, 0.31 + (y - 0.351) * 0.36, y, 0.184, 0.084, 0.026, 0.072, 0.35)
      break
    case 'diver':
      for (let i = -2; i <= 2; i++)
        p.oval('#ffab80', 0.32 + i * 0.039, 0.36, 0.225, 0.043, 0.115, 0.033, -i * 0.35)
      p.oval(white, 0.32, 0.345, 0.268, 0.05, 0.05, 0.05)
      break
    case 'juicer':
      p.oval('#94522c', 0.316, 0.337, 0.207, 0.107, 0.099, 0.098)
      p.oval(white, 0.316, 0.412, 0.207, 0.088, 0.024, 0.083)
      p.line(red, 0.012, [0.322, 0.413, 0.215], [0.373, 0.567, 0.218])
      p.oval(gold, 0.38, 0.441, 0.241, 0.052, 0.052, 0.014)
      break
    case 'surfer':
      p.oval('#ffcf42', 0.349, 0.407, 0.156, 0.118, 0.361, 0.045, -0.208)
      p.oval(white, 0.349, 0.407, 0.19, 0.038, 0.331, 0.017, -0.208)
      flower(p, 0.383, 0.562, 0.214, red, 0.037)
      break
    case 'skier':
      for (const s of [-1, 1]) {
        p.line(ink, 0.013, [0.23 + s * 0.067, 0.097, 0.171], [0.28 - s * 0.096, 0.557, 0.17])
        p.oval(red, 0.23 + s * 0.064, 0.116, 0.171, 0.049, 0.015, 0.045)
        p.oval(red, 0.28 - s * 0.085, 0.523, 0.171, 0.026, 0.063, 0.024, s * 0.34)
      }
      break
    case 'logger':
    case 'miner':
      rod()
      if (role === 'logger') {
        p.add(new T.BoxGeometry(0.172, 0.092, 0.057).rotateZ(-0.22), '#8897ab', 0.367, 0.572, 0.17)
        p.add(new T.BoxGeometry(0.048, 0.15, 0.062).rotateZ(-0.22), white, 0.447, 0.553, 0.17)
      } else {
        for (const s of [-1, 1]) {
          p.oval(mint, 0.319 + s * 0.074, 0.569 - s * 0.017, 0.17, 0.098, 0.034, 0.039, -0.22 - s * 0.45)
        }
        p.oval(gold, 0.319, 0.598, 0.17, 0.043, 0.046, 0.048)
      }
      break
    case 'ranger':
      for (const x of [0.267, 0.364]) {
        p.line(ink, 0.055, [x, 0.381, 0.171], [x, 0.34, 0.312])
        p.line('#53bad4', 0.043, [x, 0.34, 0.312], [x, 0.337, 0.326])
      }
      break
    case 'sculptor':
      for (const i of [-1, 0, 1])
        diamond(
          p,
          0.314 + i * 0.064,
          0.382 - Math.abs(i) * 0.05,
          0.212,
          i ? '#49c7fe' : '#a2ffff',
          i ? 0.066 : 0.115,
        )
      break
    case 'caravan':
    case 'wizard':
      rod(role === 'wizard' ? gold : wood)
      if (role === 'wizard') star(p, 0.325, 0.658, 0.171, 0.121)
      else {
        p.add(new T.TorusGeometry(0.073, 0.017, 6, 14), gold, 0.334, 0.666, 0.17)
        diamond(p, 0.334, 0.666, 0.17, mint, 0.039)
      }
      break
    case 'spice':
      p.profile(
        '#eda052',
        [
          [0, 0.209],
          [0.096, 0.226],
          [0.116, 0.363],
          [0, 0.368],
        ],
        1,
        0.318,
        0.202,
      )
      p.add(new T.ConeGeometry(0.108, 0.105, 10), red, 0.318, 0.416, 0.202)
      p.line(wood, 0.126, [0.318, 0.344, 0.202], [0.318, 0.367, 0.202])
      break
    case 'potter':
      jar('#c76636')
      p.line(mint, 0.11, [0.317, 0.318, 0.194], [0.317, 0.347, 0.194])
      break
    case 'explorer':
      p.line(wood, 0.018, [0.215, 0.218, 0.17], [0.314, 0.478, 0.17])
      p.add(new T.TorusGeometry(0.098, 0.019, 7, 18), gold, 0.35, 0.561, 0.17)
      p.oval(white, 0.404, 0.607, 0.171, 0.009, 0.03, 0.01, 0.62)
      break
    case 'jeweler':
      p.line(gold, 0.086, [0.31, 0.309, 0.186], [0.31, 0.351, 0.186])
      diamond(p, 0.31, 0.438, 0.186, mint, 0.115)
      break
    case 'astronomer':
      p.line(gold, 0.056, [0.186, 0.269, 0.184], [0.437, 0.512, 0.184])
      p.line(ink, 0.069, [0.307, 0.386, 0.184], [0.456, 0.531, 0.184])
      p.line(gold, 0.081, [0.44, 0.515, 0.184], [0.472, 0.547, 0.184])
      break
    case 'alchemist':
      jar('#c252f0')
      p.line(wood, 0.043, [0.317, 0.467, 0.194], [0.317, 0.505, 0.194])
      p.oval(white, 0.366, 0.382, 0.26, 0.018, 0.026, 0.012, -0.5)
      break
    case 'bard':
      p.line(wood, 0.029, [0.272, 0.253, 0.202], [0.448, 0.625, 0.202])
      p.oval('#e48b39', 0.296, 0.301, 0.214, 0.105, 0.139, 0.058, -0.44)
      p.oval(ink, 0.315, 0.339, 0.268, 0.039, 0.039, 0.009)
      for (const i of [-1, 0, 1])
        p.line(white, 0.003, [0.266 + i * 0.013, 0.237, 0.274], [0.442 + i * 0.013, 0.612, 0.234])
      p.oval(gold, 0.449, 0.626, 0.202, 0.045, 0.055, 0.04, -0.44)
      break
  }
}
