import * as T from 'three'
import { sunMix } from '../base'
import { red, blue, Model, temple, torii, teaHouse } from './models'
import type { IslandKit } from '../destinations'
export function sakura({ place, pond, grove, landscape, lights, r, ground, group }: IslandKit) {
  place(-3.29, -2.841, 0.19, 0.936, temple)
  place(2.64, -3.12, -0.22, 1.177, torii)
  place(4.908, 0.132, -0.49, 1, teaHouse)
  pond()
  grove([
    [-6.53, -1.583, 2.77],
    [-5.427, -2.849, 2.456],
    [-1.606, -4.119, 2.94],
    [0.195, -3.528, 2.292],
    [4.713, -3.385, 3.257],
    [6.39, -1.793, 2.489],
    [7.122, 0.99, 2.47],
    [-6.712, 1.959, 1.775],
    [5.386, 3.224, 1.652],
  ])
  for (let i = -6; i <= 6; i++) {
    const k = i * 0.127
    landscape.box('#b84127', -4.14, 0.24 + 1.559 - 0.392 * k * k, 1.71 + k, 0.821, 0.137, 0.138)

    for (let s of [-1, 1]) {
      landscape.box(red, -4.14 + s * 0.397, 2.119 - 0.392 * k * k, 1.71 + k, 0.076, 0.075, 0.162)
      if (i % 3 === 0) landscape.cyl(red, -4.14 + s * 0.397, 1.936 - 0.392 * k * k, 1.71 + k, 0.048, 0.479)
    }
  }
  for (const [x, z] of [
    [-5.22, -0.86],
    [-1.82, -1.58],
    [0.59, 0.396],
    [3.209, 2.787],
    [-1.421, 4.07],
    [5.74, 2.157],
  ]) {
    const y = ground(x, z)
    landscape.cyl('#777374', x, y + 0.266, z, 0.091, 0.616, 0.091, 6)
    landscape.cyl('#777374', x, y + 0.589, z, 0.189, 0.106)
    lights.box('#ffd393', x, y + 0.77, z, 0.219, 0.31, 0.217)
    landscape.cyl(blue, x, y + 0.988, z, 0.351, 0.245, 0.052, 4)
  }
  const petals = new Model(),
    heights: number[] = []
  for (let i = 0; i < 165; i++) {
    const y = r() * 8
    petals.put('detail', '#ffafd3', r() * 17 - 8.5, y, r() * 10 - 5, 0.054, 0.014, 0.031, r() * 6, r() * 6)
    while (heights.length < petals.p.length / 3) heights.push(y)
  }
  const drift = petals.mesh()
  drift.castShadow = false
  drift.geometry.setAttribute('originY', new T.Float32BufferAttribute(heights, 1))
  drift.material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sunMix.time
    shader.vertexShader =
      'attribute float originY; uniform float uTime;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
   transformed.y=position.y-originY+mod(originY-uTime*.66,8.);
   transformed.x+=.6*sin(transformed.y*1.7+position.z)+.49*cos(uTime+position.z);`,
      )
  }
  group.add(drift)
}
