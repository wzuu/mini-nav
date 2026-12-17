import * as T from 'three'
import { createPerson } from './world/person'
import type { Resident } from './bookmarks'

export function createPortrait() {
  let renderer: T.WebGLRenderer | undefined, person: ReturnType<typeof createPerson> | undefined
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-0.65, 0.65, 1.26, -0.1, 0.1, 12)
  camera.position.set(1.46, 1.28, 5)
  camera.lookAt(0, 0, 0)
  const key = new T.DirectionalLight('#fff0d3', 2.24)
  key.position.set(-3, 6, 5)
  scene.add(key, new T.HemisphereLight('#fffdfa', '#ffdda8', 1.8))
  function stop() {
    if (!person) return
    person.root.removeFromParent()
    const mats = new Set<T.Material>()
    person.root.traverse((m) => {
      if (m instanceof T.Mesh) {
        m.geometry.dispose()
        mats.add(m.material)
      }
    })
    mats.forEach((m) => m.dispose())
    person = undefined
  }
  function render(target: HTMLElement, p: Resident) {
    stop()
    if (!renderer) {
      const canvas = document.createElement('canvas')
      if (!canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })) {
        target.hidden = true
        return
      }
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true })
      renderer.setSize(252, 264, false)
    }
    target.append(renderer.domElement)
    person = createPerson(p)
    person.animate(0.4, 0)
    scene.add(person.root)
    renderer.render(scene, camera)
  }
  return { render, stop }
}
