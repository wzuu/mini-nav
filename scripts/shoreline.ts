import { clamp, smooth } from '../src/world/base'
import { radial, beach, dock } from '../src/world/terrain'

export function shorelinePixels() {
  const n = 512,
    field = new Uint8Array(n * n * 4)
  const { x: ox, z: oz, rot } = dock
  const ca = Math.cos(rot),
    sa = Math.sin(rot)
  const reefs = [
    [-7.45, 4.12, 0.51],
    [-9.82, -0.76, 0.46],
    [8.46, 3.46, 0.38],
    [7.09, 4.44, 0.24],
    [9.43, -2.44, 0.67],
    [4.08, 6.34, 0.33],
    [-4.33, 6.2, 0.22],
  ]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = (j / n - 0.5) * 32,
        z = (i / n - 0.5) * 32,
        sand = beach(x, z),
        k = 4 * (i * n + j)
      const d = (radial(x, z) - 1.049) * 6.7 - sand * 0.17
      const u = (x - ox) * ca - (z - oz) * sa,
        w = (x - ox) * sa + (z - oz) * ca
      const boat = Math.hypot((u - 1.72) * 1.61, w - 3.22) - 1.24
      const pier = Math.max(Math.abs(u) - 0.74, Math.abs(w - 2) - 2)
      let rock = 20
      if (d > 0 && d < 5) for (const [a, b, r] of reefs) rock = Math.min(rock, Math.hypot(x - a, z - b) - r)
      field[k] = clamp((d + 1) / 7) * 255
      field[k + 1] = clamp((Math.min(boat, rock, pier + 0.06) + 1) / 3) * 255
      field[k + 2] = clamp(sand * (1 - smooth(0, 2.1, d))) * 255
      field[k + 3] = 255
    }
  return { field, n }
}
