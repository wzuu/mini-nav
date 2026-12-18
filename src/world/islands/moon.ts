import { TAU } from '../base'
import { gold, blue, spin, Model, observatory, magicHouse, mushroom, crystal } from './models'
import type { IslandKit } from '../destinations'
export function moon({ place, grove, landscape, lights, movable, r, ground }: IslandKit) {
  place(-3.28, -2.758, 0.185, 0.993, observatory)
  place(4.745, 0.179, -0.43, 0.934, magicHouse)
  for (let i = 0; i < 3; i++) {
    const fragment = new Model()
    fragment.ball('#695989', 0, 0, 0, 0.71, 0.31, 0.58)
    fragment.ball('#9789c5', 0, 0.15, 0, 0.7, 0.17, 0.55)
    crystal(fragment, 0, 0.29, 0, 0.85)
    movable(fragment, (o, t) => {
      o.position.set(-7.2 - i * 0.58, 1.3 + i * 0.62 + 0.13 * Math.sin(t + i), -2 - i * 0.6)
      o.rotation.y = 0.2 * t
    })
  }
  grove([
    [-6.336, -1.066, 2.372],
    [-5.456, -2.736, 3.137],
    [-1.549, -3.615, 2.127],
    [4.827, -2.958, 2.778],
    [6.139, -1.593, 2.38],
    [6.884, 1.123, 2.087],
    [-6.186, 1.456, 1.545],
  ])
  for (let i = 0; i < 26; i++) {
    const x = -5.66 + r() * 3.311,
      z = 1.42 + r() * 1.264
    crystal(landscape, x, ground(x, z), z, 0.34 + r() * 0.878)
  }
  for (const [x, z, h] of [
    [-5.02, 1.78, 0.896],
    [3.876, -2.514, 1.12],
    [-5.678, 2.551, 0.686],
    [5.11, 2.858, 0.642],
    [0.435, 0.485, 0.512],
    [-1.38, 4.446, 0.45],
  ])
    mushroom(landscape, x, ground(x, z), z, h, '#e44575')
  landscape.cyl('#544084', 1.883, 1.674, -3.227, 1.324, 0.472, 1.15)
  landscape.cyl(gold, 1.883, 1.913, -3.227, 1.189, 0.085)
  landscape.cyl(blue, 1.883, 2.24, -3.227, 0.232, 0.708)

  for (let j = 0; j < 14; j++) {
    const a = (TAU * j) / 14,
      x = 1.883 + Math.cos(a) * 1.084,
      z = -3.227 + Math.sin(a) * 1.084
    landscape.cyl('#493a79', x, 2.049, z, 0.073, 0.27)
    lights.ball('#ffdf84', x, 2.212, z, 0.095)
  }
  const planet = new Model()
  planet.ball('#4656c8', 0, 0, 0, 0.938)
  planet.ring(gold, 0, 0, 0, 1.464, spin)
  planet.ring('#fab448', 0, 0, 0, 1.635, 0.3)
  planet.ring('#ffe7ab', 0, 0, 0, 1.254, 0.26, 1.192)
  planet.ball('#ffcf50', 1.459, 0, 0, 0.239)
  planet.ball('#ff8766', -1.458, 0, 0, 0.169)
  for (let k = 0; k < 20; k++)
    planet.ball(gold, 0.938 * Math.cos((k * TAU) / 20), 0, 0.938 * Math.sin((k * TAU) / 20), 0.034)
  movable(planet, (o, t) => {
    o.position.set(1.883, 3.998 + 0.135 * Math.sin(t), -3.227)
    o.rotation.set(0.27, t * 0.283, 0.366)
  })
}
