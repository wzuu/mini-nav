import type { createWorld } from './world/scene'
import { islands } from './islands'
import './photo.css'

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
function download(blob: Blob, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}

export function photography(
  world: ReturnType<typeof createWorld>,
  hide: (on: boolean) => void,
  current: () => number,
) {
  const button = document.querySelector<HTMLButtonElement>('#photo')!
  const panel = document.createElement('section')
  panel.id = 'photography'
  panel.hidden = true
  panel.setAttribute('aria-label', '摄影模式')
  panel.innerHTML = `
 <div class="viewfinder"></div>
 <div class="camera-head"><strong>自由镜头</strong><button id="restoreCamera">重置视角</button><button id="exitCamera">退出</button></div>
 <div class="camera-tools">
 <output>拖动旋转 · Shift 拖动平移 · 滚轮缩放</output>
 <div><button id="pan" aria-pressed="false">平移</button><button id="minus" aria-label="缩小">−</button><button id="plus" aria-label="放大">＋</button>
 <select aria-label="壁纸长边" id="pixels"><option value="1920">1920 px</option><option value="2560">2560 px</option><option value="3840">3840 px</option></select>
 <button id="wallpaper">保存壁纸</button></div>
 <div><select aria-label="延时倍速" id="speed"><option value="3">3×</option><option selected value="6">6×</option><option value="12">12×</option></select>
 <label><input id="orbitCamera" type="checkbox"> 环绕</label>
 <button id="record">延时摄影</button></div></div>`
  document.body.append(panel)
  const btn = (id: string) => panel.querySelector<HTMLButtonElement>('#' + id)!
  const status = panel.querySelector('output')!
  const finder = panel.querySelector<HTMLElement>('.viewfinder')!
  const shot = world.shot
  const hint = status.textContent
  let origin = { ...shot }
  let recorder: MediaRecorder | undefined
  let pointer: number | undefined,
    x = 0,
    y = 0,
    pan = false
  function restore() {
    Object.assign(shot, origin)
  }
  function exit() {
    if (recorder?.state === 'recording') recorder.stop()
    pointer = undefined
    shot.enabled = false
    shot.speed = 1
    shot.orbit = false
    panel.hidden = true
    hide(false)
    button.focus()
  }
  button.onclick = () => {
    if (world.moving() || recorder) return
    hide(true)
    panel.hidden = false
    status.textContent = hint
    const camera = world.camera
    const { x, y, z } = camera.getWorldDirection(camera.position.clone())
    Object.assign(shot, {
      enabled: true,
      yaw: Math.atan2(-x, -z),
      pitch: Math.asin(-y),
      zoom: camera.zoom,
      x: 0,
      z: 0,
    })
    origin = { ...shot }
    finder.focus()
  }
  btn('exitCamera').onclick = exit
  btn('restoreCamera').onclick = () => {
    if (!recorder) restore()
  }
  btn('pan').onclick = () => {
    pan = !pan
    btn('pan').setAttribute('aria-pressed', String(pan))
  }
  const zoom = (factor: number) => (shot.zoom = clamp(shot.zoom * factor, 0.65, 5))
  btn('plus').onclick = () => zoom(1.2)
  btn('minus').onclick = () => zoom(1 / 1.2)
  finder.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(-e.deltaY * 0.0015))
  }
  finder.tabIndex = -1
  finder.onpointerdown = (e) => {
    if (pointer !== undefined) return
    pointer = e.pointerId
    finder.setPointerCapture(pointer)
    x = e.clientX
    y = e.clientY
  }
  finder.onlostpointercapture = () => {
    pointer = undefined
  }
  finder.onpointermove = (e) => {
    if (e.pointerId !== pointer) return
    const dx = e.clientX - x,
      dy = e.clientY - y
    x = e.clientX
    y = e.clientY
    if (pan || e.shiftKey) {
      const f = (world.camera.right - world.camera.left) / innerWidth / shot.zoom
      const c = Math.cos(shot.yaw),
        s = Math.sin(shot.yaw)
      shot.x = clamp(shot.x - f * (dx * c + dy * s), -9, 9)
      shot.z = clamp(shot.z + f * (dx * s - dy * c), -7, 7)
    } else {
      shot.yaw -= dx * 0.007
      shot.pitch = clamp(shot.pitch + dy * 0.005, 0.25, 1.53)
    }
  }
  window.addEventListener(
    'keydown',
    (e) => {
      if (panel.hidden) return
      e.stopImmediatePropagation()
      if (e.key === 'Escape') exit()
    },
    true,
  )
  const name = () => islands[current()].name + '-' + Date.now()
  btn('wallpaper').onclick = async () => {
    const save = btn('wallpaper')
    save.disabled = true
    try {
      const image = world.wallpaper(Number(panel.querySelector<HTMLSelectElement>('#pixels')!.value))
      const blob = await new Promise<Blob | null>((resolve) => image.toBlob(resolve, 'image/png'))
      if (!blob) throw Error()
      download(blob, name() + '.png')
      status.textContent = '壁纸已生成 · ' + image.width + ' × ' + image.height
    } catch {
      status.textContent = '导出失败，请尝试较低分辨率'
    } finally {
      save.disabled = !!recorder
    }
  }
  const record = btn('record')
  const speed = panel.querySelector<HTMLSelectElement>('#speed')!
  const orbit = panel.querySelector<HTMLInputElement>('#orbitCamera')!
  const supported = typeof MediaRecorder !== 'undefined' && !!HTMLCanvasElement.prototype.captureStream
  if (!supported) {
    record.disabled = true
    record.textContent = '浏览器不支持录像'
  }
  record.onclick = () => {
    if (recorder) {
      if (recorder.state === 'recording') recorder.stop()
      return
    }
    const video = document.createElement('canvas')
    const source = world.renderer.domElement
    const scale = Math.min(1, 1920 / Math.max(source.width, source.height))
    video.width = Math.max(2, 2 * Math.round((source.width * scale) / 2))
    video.height = Math.max(2, 2 * Math.round((source.height * scale) / 2))
    const ctx = video.getContext('2d')!
    const chunks: Blob[] = []
    const start = performance.now()
    let stream: MediaStream | undefined
    const filename = name()
    let failed = false
    const finish = () => {
      stream?.getTracks().forEach((t) => t.stop())
      recorder = undefined
      shot.speed = 1
      shot.orbit = false
      shot.copy = undefined
      speed.disabled = orbit.disabled = btn('wallpaper').disabled = btn('restoreCamera').disabled = false
      record.textContent = '延时摄影'
      record.removeAttribute('data-live')
    }
    try {
      stream = video.captureStream(30)
      const mimeType = ['video/webm;codecs=vp9', 'video/webm', 'video/mp4'].find((m) =>
        MediaRecorder.isTypeSupported(m),
      )
      const rec = new MediaRecorder(stream, { mimeType: mimeType || '', videoBitsPerSecond: 6500000 })
      recorder = rec
      rec.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data)
      }
      rec.onerror = () => {
        failed = true
      }
      rec.onstop = () => {
        finish()
        if (failed || !chunks.length) {
          status.textContent = '录制失败，请检查浏览器支持'
          return
        }
        const type = chunks[0].type || rec.mimeType
        download(new Blob(chunks, { type }), filename + (type.includes('mp4') ? '.mp4' : '.webm'))
        status.textContent = '延时视频已生成'
      }
      rec.start(1000)
      shot.speed = Number(speed.value)
      shot.orbit = orbit.checked
      speed.disabled = orbit.disabled = btn('wallpaper').disabled = btn('restoreCamera').disabled = true
      shot.copy = () => {
        ctx.drawImage(source, 0, 0, video.width, video.height)
        const seconds = Math.floor((performance.now() - start) / 1000)
        status.textContent = '录制中 · ' + shot.speed + '× · ' + seconds + ' 秒'
        if (seconds >= 180 && rec.state === 'recording') rec.stop()
      }
      record.textContent = '停止并保存'
      record.setAttribute('data-live', '')
      world.renderIsland()
    } catch {
      finish()
      status.textContent = '无法开始录制'
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && recorder?.state === 'recording') recorder.stop()
  })
}
