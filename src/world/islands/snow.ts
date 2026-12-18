import { v } from '../base'
import { gold, cream, red, white, blue, ice, Model, chalet, snowman, pinnacle } from './models'
import type { IslandKit } from '../destinations'
export function snow({ place, pond, grove, landscape, movable, chimneys, r, ground }: IslandKit) {
  for (const [x, z, h, w] of [
    [-3.98, -3.117, 4.21, 2.148],
    [-1.594, -3.757, 3.126, 1.49],
    [-5.917, -2.113, 2.661, 1.332],
    [5.425, -2.751, 2.98, 1.689],
  ]) {
    place(x, z, r(), 1, (b) => pinnacle(b, w, h))
  }
  place(2.119, -3.23, -0.266, 1, (b) => chalet(b, red))
  place(4.963, 0.387, -0.47, 0.828, (b) => chalet(b, blue))
  chimneys.push(v(3.18, ground(2.119, -3.23) + 3.68, -3.39), v(5.865, ground(4.963, 0.387) + 2.99, 0.393))
  pond(true)
  grove([
    [-7.153, -0.26, 2.626],
    [-6.179, -1.121, 2.24],
    [-5.515, -1.29, 1.563],
    [-2.367, -1.653, 1.788],
    [-0.697, -2.634, 2.194],
    [0.042, -2.949, 2.573],
    [4.164, -2.43, 2.214],
    [6.732, -1.488, 2.834],
    [7.06, -0.23, 1.852],
    [6.744, 1.357, 2.32],
    [5.282, 3.02, 1.817],
    [-6.693, 1.669, 1.869],
    [-5.447, 3.218, 1.297],
  ])
  place(0.443, 0.436, -0.33, 0.79, snowman)

  for (const [x, z] of [
    [-3.68, 4.19],
    [2.932, 4.04],
    [-5.791, 2.625],
  ]) {
    const y = ground(x, z)
    for (let j = 0; j < 3; j++)
      landscape.ball(ice, x + j * 0.211, y + 0.065, z + r() * 0.217, 0.246, 0.14, 0.192)
  }
  const a = v(-6.07, 4.668, -0.844),
    b = v(0.048, 3.899, -1.922)
  for (const pt of [a, b]) {
    landscape.cyl(blue, pt.x, pt.y - 1.62, pt.z, 0.073, 3.26)
    landscape.box(blue, pt.x, pt.y, pt.z, 0.18, 0.18, 0.86)
  }
  for (const i of [-1, 1]) {
    landscape.beam([a.x, a.y, a.z + i * 0.34], [b.x, b.y, b.z + i * 0.34], 0.027, blue)
    const car = new Model()
    car.cyl(blue, 0, -0.194, 0, 0.036, 0.398)
    car.box(i > 0 ? red : gold, 0, -0.689, 0, 0.765, 0.689, 0.584)
    car.box(blue, 0, -0.65, 0, 0.779, 0.35, 0.607)
    car.box(white, 0, -0.332, 0, 0.807, 0.099, 0.612)
    car.box(cream, 0, -0.626, 0.309, 0.041, 0.354, 0.026)
    movable(car, (o, t) => {
      o.position.lerpVectors(a, b, 0.5 + i * 0.44 * Math.sin(0.335 * t))
      o.position.z += i * 0.34
    })
  }
}
