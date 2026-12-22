import { contours } from '../islands'
import type { Point } from './base'
// Terrain and route coordinates are shared by geometry, texture painting and walkers.
const bends = [0, 0.22, -0.3, 0.32, -0.21, 0.28]
const relief = [0, 0.12, -0.16, 0.38, 0.23, 0.31]
// Additional paths connect each island's distinct points of interest.
const trails: Point[][] = [
  [
    [-1.35, -0.32],
    [-1.5, 0.16],
    [-1.35, 0.64],
    [-0.96, 1.31],
  ],
  [
    [-6.57, 0.35],
    [-6.35, 1.52],
    [-5.96, 2.57],
    [-4.39, 3.54],
  ],
  [
    [-6.57, 0.35],
    [-6.3, 1.22],
    [-5.85, 2.1],
    [-4.39, 3.54],
    [-2.8, 3.44],
  ],
  [
    [-3.61, 3.63],
    [-2.78, 2.95],
    [-1.98, 2.12],
    [-1.11, 0.22],
  ],
  [
    [-0.57, -0.56],
    [0.19, -0.22],
    [1.18, 0.28],
    [1.87, 1.23],
    [2.6, 1.43],
  ],
  [
    [-5.48, 0.01],
    [-3.83, -0.05],
    [-2.23, 0.18],
    [-1.51, 1.47],
    [-0.88, 2.1],
  ],
]
export function islandLayout(id: number, axis = 1, road = 0) {
  const [offset, width, taper] = contours[id]
  return {
    trail: trails[id % trails.length],
    shape: [offset, width * axis, taper],
    route([x, z]: Point): Point {
      const k = (bends[id % bends.length] + road) * Math.max(0, Math.min(1, 4.7 - z))
      return [x + k * Math.sin(z * 1.6 + id), z + k * 0.48 * Math.sin(x * 1.3 + id)]
    },
    elevation(x: number, z: number) {
      const back = Math.min(1, Math.max(0, (-z + 0.6) / 2.6))
      return relief[id % relief.length] * back * (0.5 + 0.5 * Math.cos(x * 0.7 + id))
    },
  }
}
export type Layout = ReturnType<typeof islandLayout>
