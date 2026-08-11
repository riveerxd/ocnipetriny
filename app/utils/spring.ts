/**
 * Spring engine.
 *
 * One rAF loop drives every spring in the page. Springs always animate from
 * their CURRENT value and velocity, so a gesture can be interrupted and
 * reversed without the value jumping - which is the whole reason to use a
 * spring instead of a CSS transition for anything a finger can touch.
 *
 * (bounce, response) maps to Apple's damping ratio / response:
 *   bounce 0    -> zeta 1.0  critically damped, no overshoot
 *   bounce 0.2  -> zeta 0.8  slight overshoot, only for thrown things
*/

export interface SpringOpts {
  bounce?: number
  response?: number
}

const active = new Set<Spring>()
let raf: number | null = null
let prev = 0

function loop(now: number) {
  const dt = Math.min(0.064, (now - prev) / 1000) || 0.016
  prev = now
  for (const s of [...active]) s.step(dt)
  raf = active.size ? requestAnimationFrame(loop) : null
}

function start() {
  if (raf !== null) return
  prev = performance.now()
  raf = requestAnimationFrame(loop)
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export class Spring {
  x: number
  target: number
  v = 0
  onChange: ((x: number, v: number) => void) | null = null
  private zeta: number
  private omega: number
  private eps = 4e-4

  constructor(value = 0, { bounce = 0, response = 0.4 }: SpringOpts = {}) {
    this.x = value
    this.target = value
    this.zeta = 1 - Math.max(0, Math.min(1, bounce))
    this.omega = (2 * Math.PI) / response
  }

  /** Retune mid-flight (e.g. add bounce only when a flick preceded it). */
  tune({ bounce, response }: SpringOpts) {
    if (bounce != null) this.zeta = 1 - Math.max(0, Math.min(1, bounce))
    if (response != null) this.omega = (2 * Math.PI) / response
    return this
  }

  /** Re-target. Velocity is preserved unless given, so reversals blend. */
  to(target: number, velocity?: number) {
    this.target = target
    if (velocity !== undefined) this.v = velocity
    if (prefersReducedMotion()) {
      this.x = target
      this.v = 0
      this.emit()
      return this
    }
    active.add(this)
    start()
    return this
  }

  /** Jump with no animation - used for 1:1 pointer tracking. */
  set(value: number) {
    this.x = this.target = value
    this.v = 0
    this.emit()
    return this
  }

  /** Detach from the loop, keeping the current value (grab an in-flight spring). */
  halt() {
    active.delete(this)
    this.v = 0
    return this
  }

  step(dt: number) {
    const k = this.omega * this.omega
    const c = 2 * this.zeta * this.omega
    // sub-step so a long frame gap stays stable
    const n = Math.min(8, Math.ceil(dt / 0.004))
    const h = dt / n
    for (let i = 0; i < n; i++) {
      const a = -k * (this.x - this.target) - c * this.v
      this.v += a * h
      this.x += this.v * h
    }
    const span = Math.max(1, Math.abs(this.target))
    if (Math.abs(this.x - this.target) / span < this.eps
      && Math.abs(this.v) / span < this.eps * 8) {
      this.x = this.target
      this.v = 0
      active.delete(this)
    }
    this.emit()
  }

  private emit() {
    if (this.onChange) this.onChange(this.x, this.v)
  }
}

/** Short pointer history, so a release can hand its velocity to a spring. */
export class Tracker {
  private pts: { v: number; t: number }[] = []
  add(v: number) {
    this.pts.push({ v, t: performance.now() })
    if (this.pts.length > 6) this.pts.shift()
  }
  clear() { this.pts = [] }
  velocity(): number {
    if (this.pts.length < 2) return 0
    const b = this.pts[this.pts.length - 1]!
    let a = this.pts[0]!
    for (const p of this.pts) if (b.t - p.t <= 90) { a = p; break }
    const dt = (b.t - a.t) / 1000
    return dt > 0.001 ? (b.v - a.v) / dt : 0
  }
}

/**
 * Apple's momentum projection (exponential decay - NOT the textbook
 * v^2/2a). Answers "where would this come to rest?" so a flick can snap to
 * the target nearest where it was GOING, not where it was released.
*/
export function project(velocity: number, decel = 0.998): number {
  return (velocity / 1000) * decel / (1 - decel)
}

/** Progressive resistance past a boundary, instead of a hard stop. */
export function rubber(overshoot: number, dimension: number, c = 0.55): number {
  return (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot))
}
