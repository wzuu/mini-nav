import * as T from 'three'
import { Batch } from './base'
import { ground } from './terrain'
import { studio } from '../studio'
import type { Layout } from './layout'
export function wildlife(root: T.Group, id: number, layout: Layout) {
  const flock = Array.from({ length: 6 }, (_, i) => {
    const parts = new Batch(),
      wings = new Batch()
    const body = ['#422630', '#ff6438', '#df4531', '#fff8ea', '#ffce80', '#fff599'][id % 6]
    parts.put('blob', body, 0, 0, 0, 0.085, 0.07, 0.158)
    for (const s of [-1, 1]) {
      parts.put('detail', '#372331', s * 0.042, 0.036, 0.119, 0.018, 0.018, 0.018)
      if (id === 0 || id === 5) {
        wings.put(
          'blob',
          id === 5 ? '#b8fffb' : i % 2 ? '#fff6ac' : '#ffc054',
          s * 0.103,
          0.05,
          0.04,
          0.114,
          0.015,
          0.095,
          0,
          0,
          s * 0.42,
        )
        wings.put('blob', '#fff8df', s * 0.079, 0.043, -0.063, 0.077, 0.015, 0.065, 0, 0, s * 0.45)
      } else if (id === 1) {
        parts.put('blob', '#fff6dc', 0, 0.034, 0.027, 0.084, 0.049, 0.055)
        wings.put('detail', body, s * 0.049, 0, -0.17, 0.057, 0.015, 0.105, s * -0.55)
      } else if (id === 2) {
        wings.put('blob', body, s * 0.137, 0.05, 0.1, 0.068, 0.064, 0.072)
        for (let k = 0; k < 3; k++)
          parts.put('tube', body, s * 0.094, -0.025, k * 0.065 - 0.091, 0.011, 0.13, 0.011, 0, 0, s * 0.99)
      } else if (id === 3) {
        parts.put('blob', body, 0, 0.083, 0.079, 0.095, 0.092, 0.09)
        parts.put('blob', '#352426', s * 0.052, 0.1, 0.153, 0.016, 0.016, 0.016)
        wings.put('blob', body, s * 0.052, 0.201, 0.056, 0.036, 0.105, 0.03, 0, -0.23, -s * 0.22)
      } else {
        parts.put('blob', body, s * 0.086, 0.064, -0.12, 0.064, 0.083, 0.2, 0, 0.6)
        wings.put('blob', '#eb9b52', s * 0.057, 0.076, 0.052, 0.035, 0.052, 0.035)
      }
    }
    const mesh = parts.mesh(id === 5 ? new T.MeshBasicMaterial({ vertexColors: true }) : undefined),
      wing = wings.mesh()
    mesh.userData.dynamic = true
    mesh.add(wing)
    root.add(mesh)
    return (time: number) => {
      mesh.visible = studio.animals !== 1 && i < (studio.animals === 2 ? 6 : 3)
      if (!mesh.visible) return
      const a = time * (0.39 + i * 0.027) + i * 2.39,
        x = -4.06 + Math.sin(a) * (id === 1 ? 1.15 : 1.49),
        z = 1.54 + Math.cos(a) * 0.61
      const fly = id === 0 || id === 5
      if (id === 2 || id === 3 || id === 4) {
        const u = 1.4 + Math.sin(a) * 1.8,
          w = 3.69 + i * 0.135
        mesh.position.set(
          u,
          ground(u, w, layout) + 0.092 + (id === 3 ? 0.15 * Math.abs(Math.sin(a * 6)) : 0),
          w,
        )
        mesh.rotation.y = Math.cos(a) > 0 ? 1.57 : -1.57
      } else {
        mesh.position.set(
          x,
          fly ? ground(x, z, layout) + 1.1 + 0.34 * Math.sin(3 * a) : ground(-4.064, 1.536, layout) + 0.295,
          z,
        )
        mesh.rotation.y = Math.atan2(Math.cos(a) * 1.15, -Math.sin(a) * 0.61)
      }
      wing.scale.x = fly ? 0.63 + 0.36 * Math.sin(time * 17 + i) : 1
      wing.rotation.y = 0.2 * Math.sin(time * 7 + i)
    }
  })
  return (t: number) => flock.forEach((step) => step(t))
}

export function decorations(id: number, layout: Layout) {
  const b = new Batch()
  for (const [x, z, k] of studio.layouts[id].objects) {
    const y = ground(x, z, layout)
    if (k === 0) {
      b.put('tube', '#803e1b', x, y + 0.38, z, 0.08, 0.78, 0.08)
      for (let i = 0; i < 3; i++)
        b.put(
          'cone',
          ['#286951', '#349265', '#7ab659'][i],
          x,
          y + 0.58 + i * 0.29,
          z,
          0.47 - i * 0.07,
          0.81,
          0.47 - i * 0.07,
        )
    } else if (k === 1) {
      for (let j = 0; j < 8; j++) {
        const u = x + Math.sin(j * 2.4) * 0.24,
          w = z + Math.cos(j * 2.4) * 0.21
        b.put('blob', '#5a9f41', u, y + 0.11, w, 0.21, 0.17, 0.19)
        b.put('detail', j % 2 ? '#ffe7b4' : '#f55f76', u, y + 0.29, w, 0.09, 0.09, 0.09)
      }
    } else if (k === 2) {
      b.put('tube', '#533825', x, y + 0.47, z, 0.051, 0.97, 0.051)
      b.put('bevel', '#ffe485', x, y + 1, z, 0.23, 0.32, 0.23)
      b.put('cone', '#703329', x, y + 1.24, z, 0.26, 0.24, 0.26)
    } else if (k === 3) {
      for (let i = -1; i <= 1; i++)
        b.put(
          'detail',
          i ? '#c49bed' : '#75dcfa',
          x + i * 0.17,
          y + 0.36,
          z,
          0.17,
          i ? 0.43 : 0.74,
          0.19,
          0,
          0,
          -i * 0.42,
        )
    } else {
      for (const s of [-1, 1]) b.put('box', '#66422e', x + s * 0.37, y + 0.15, z, 0.105, 0.34, 0.4)
      b.put('bevel', '#c88751', x, y + 0.36, z, 1, 0.11, 0.44)
      b.put('bevel', '#c88751', x, y + 0.56, z - 0.2, 1, 0.32, 0.08)
    }
  }
  return b.p.length ? b.mesh() : null
}
