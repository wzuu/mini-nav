import type { Role } from '../jobs'
// Tempo, reach, arm swing, forward lean and lateral sweep in radians.
const motion: Record<Role, [number, number, number, number, number]> = {
  farmer: [3, 0.86, 0.56, 0.28, 0.35],
  baker: [6, 0.89, 0.32, 0.22, 0.12],
  sailor: [2, 0.57, 0.27, 0.12, 0.42],
  postman: [2.6, 1.32, 0.17, 0.08, 0.04],
  gardener: [2.1, 0.98, 0.38, 0.26, 0.4],
  florist: [2.7, 1.08, 0.33, 0.16, 0.17],
  keeper: [3.8, 1.11, 0.54, 0.22, 0.37],
  tea: [1.8, 1.2, 0.22, 0.1, 0.12],
  dancer: [3.2, 1.57, 0.7, 0.03, 0.82],
  lantern: [1.9, 1.35, 0.41, 0.04, 0.17],
  lifeguard: [3, 1.7, 0.48, 0.05, 0.34],
  diver: [2.4, 0.85, 0.59, 0.13, 0.54],
  juicer: [6.2, 1.38, 0.33, 0.06, 0.22],
  surfer: [1.8, 0.46, 0.18, 0.15, 0.9],
  beacon: [1.4, 1.37, 0.31, 0.05, 0.74],
  skier: [3.4, 0.82, 0.64, 0.25, 0.21],
  logger: [2.7, 1.12, 0.97, 0.36, 0.08],
  angler: [1.6, 0.62, 0.14, 0.09, 0.08],
  ranger: [2, 1.65, 0.31, 0.07, 0.26],
  sculptor: [5.8, 0.78, 0.51, 0.21, 0.08],
  caravan: [2.2, 0.82, 0.25, 0.07, 0.38],
  spice: [4, 1.13, 0.31, 0.21, 0.28],
  potter: [3.4, 0.85, 0.16, 0.27, 0.22],
  explorer: [2.5, 1.47, 0.25, 0.11, 0.14],
  jeweler: [3.2, 1.34, 0.12, 0.14, 0.06],
  wizard: [2.4, 1.72, 0.65, 0.07, 0.48],
  astronomer: [1.3, 2.09, 0.09, 0.02, 0.17],
  alchemist: [3.4, 1.16, 0.19, 0.17, 0.4],
  miner: [2.9, 1.2, 0.87, 0.29, 0.09],
  bard: [7.5, 1, 0.17, 0.07, 0.24],
}
export function perform(
  role: Role,
  t: number,
  s: number,
  arm: { x: number; z: number },
  body: { x: number },
) {
  const [tempo, reach, swing, lean, sweep] = motion[role]
  const beat = Math.sin(t * tempo)
  body.x = lean * (0.7 + 0.58 * beat)
  arm.x = -reach + swing * (role === 'skier' || role === 'diver' ? s : 1) * beat
  arm.z += s * sweep * Math.cos(t * tempo + 0.5)
}
