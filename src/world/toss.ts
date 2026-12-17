import { MathUtils, Vector2 } from 'three'

// Screen-space motion keeps a grabbed resident under the pointer at any zoom.
// Only the model leaves its route. Its path position remains the landing point.
export class Toss {
  private velocity = new Vector2()
  private point = new Vector2()
  private last: number
  private elapsed = 0
  private freeTime = 0
  private held = true
  private tilt = 0
  private spin = 0
  lift = 0
  roll = 0
  squash = 0
  constructor(x: number, y: number, now: number) {
    this.point.set(x, y)
    this.last = now
  }

  drag(x: number, y: number, now: number) {
    const dt = Math.max(0.004, (now - this.last) / 1000)
    const blend = 1 - Math.exp(-24 * dt)
    this.velocity.x += ((x - this.point.x) / dt - this.velocity.x) * blend
    this.velocity.y += ((y - this.point.y) / dt - this.velocity.y) * blend
    this.velocity.clampLength(0, 2200)
    this.point.set(x, y)
    this.last = now
  }

  release(now: number, cancel: boolean) {
    this.held = false
    this.velocity.multiplyScalar(cancel ? 0 : Math.exp(-Math.max(0, now - this.last - 30) / 55))
    this.freeTime = Math.min(0.46, this.velocity.length() / 2200)
  }

  step(dt: number, unit: number, home: Vector2) {
    const { point, velocity } = this
    if (this.held) velocity.multiplyScalar(Math.exp(-dt * 6))
    else {
      this.elapsed += dt
      const flight = Math.max(0, Math.min(dt, this.freeTime - this.elapsed + dt))
      velocity.y += 1400 * flight
      point.addScaledVector(velocity, flight)
      velocity.multiplyScalar(Math.exp(-2.2 * flight))
    }
    const margin = Math.min(unit * 0.85, innerHeight / 2, innerWidth / 2)
    if (point.x < margin || point.x > innerWidth - margin) {
      point.x = MathUtils.clamp(point.x, margin, innerWidth - margin)
      if (!this.held) velocity.x *= -0.55
    }
    if (point.y < margin || point.y > innerHeight - margin) {
      point.y = MathUtils.clamp(point.y, margin, innerHeight - margin)
      if (!this.held) velocity.y *= -0.48
    }
    const returning = this.elapsed - this.freeTime
    const back = MathUtils.smoothstep(returning, 0, 0.46)
    this.lift = 1 - back
    this.squash = Math.sin(Math.PI * MathUtils.smoothstep(returning, 0.42, 0.65))
    const pull = MathUtils.clamp(-velocity.x / 900, -1.05, 1.05)
    this.spin += (pull - this.tilt) * 90 * dt
    this.spin *= Math.exp(-7 * dt)
    this.tilt += this.spin * dt
    this.roll = this.tilt * this.lift
    home.lerp(point, this.lift)
    home.y -= unit * 0.72 * Math.sin(Math.PI * back)
    return returning >= 0.65
  }
}
