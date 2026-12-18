import { studio } from './studio'
export function ambience() {
  let ctx: AudioContext | undefined,
    timer = 0,
    mode = 0
  function update() {
    const next = document.hidden ? 0 : studio.audio
    if (next === mode && ctx?.state === 'running') return
    clearInterval(timer)
    void ctx?.close()
    ctx = undefined
    mode = next
    if (!mode || !window.AudioContext) return
    const c = (ctx = new AudioContext())
    const gain = c.createGain()
    gain.gain.value = 0.045
    gain.connect(c.destination)
    if ([1, 2, 4, 6].includes(mode)) {
      const buffer = c.createBuffer(1, c.sampleRate * 6, c.sampleRate),
        d = buffer.getChannelData(0)
      for (let i = 0; i < d.length; i++)
        d[i] = (Math.random() * 2 - 1) * (mode === 6 ? (Math.random() < 0.002 ? 1 : 0.05) : 1)
      const s = c.createBufferSource(),
        filter = c.createBiquadFilter()
      filter.type = mode === 4 ? 'highpass' : 'lowpass'
      filter.frequency.value = [0, 850, 400, 0, 2600, 0, 4200][mode]
      s.buffer = buffer
      s.loop = true
      s.connect(filter).connect(gain)
      s.start()
      const wave = c.createOscillator(),
        amp = c.createGain()
      wave.frequency.value = mode === 1 ? 0.16 : 0.09
      amp.gain.value = 0.022
      wave.connect(amp).connect(gain.gain)
      wave.start()
    } else {
      const note = () => {
        const start = c.currentTime,
          f =
            mode === 3
              ? 1500 + Math.random() * 900
              : mode === 5
                ? [784, 988, 1175][Math.floor(Math.random() * 3)]
                : 294
        for (const h of [1, 2.01, 3.04]) {
          const o = c.createOscillator(),
            g = c.createGain()
          o.frequency.value = f * h
          if (mode === 3) o.frequency.exponentialRampToValueAtTime(f * h * 1.5, start + 0.12)
          g.gain.setValueAtTime(0.001, start)
          g.gain.linearRampToValueAtTime(0.36 / h, start + 0.015)
          g.gain.exponentialRampToValueAtTime(0.001, start + (mode === 3 ? 0.23 : 3.8))
          o.connect(g).connect(gain)
          o.start()
          o.stop(start + 4)
        }
      }
      note()
      timer = window.setInterval(note, mode === 7 ? 19000 : mode === 3 ? 3200 : 5100)
    }
  }
  window.addEventListener('studio', update)
  document.addEventListener('visibilitychange', update)
  window.addEventListener('pointerdown', () => {
    if (!ctx) update()
    else void ctx.resume()
  })
}
