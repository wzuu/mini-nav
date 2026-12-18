import { Model, gold, wood, red, jade, palace, spire, market } from './models'
import type { IslandKit } from '../destinations'
export function desert({ movable, place, pond, grove, landscape, r, ground }: IslandKit) {
  place(-3.445, -2.665, 0.31, 0.969, spire)
  place(2.016, -3.25, -0.246, 1, palace)
  place(4.961, 0.129, -0.561, 0.993, market)
  pond()
  const canopy = new Model()
  for (let j = 0; j < 10; j++) {
    canopy.box(j % 2 ? red : gold, (j - 4.5) * 0.149, 0.036 * Math.cos(j), 0, 0.152, 0.054, 0.79)
    canopy.box(j % 2 ? red : gold, (j - 4.5) * 0.149, -0.084, 0.39, 0.15, 0.2, 0.043)
  }
  for (const x of [1.94, 3.25]) landscape.cyl(wood, x, ground(x, 2.31) + 0.49, 2.31, 0.027, 1.23)
  movable(canopy, (o, t) => {
    o.position.set(2.595, ground(2.595, 2.31) + 1.09, 2.31)
    o.rotation.x = 0.083 * Math.sin(t * 2)
  })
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
}
