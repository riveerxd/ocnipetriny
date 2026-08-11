import { Spring, prefersReducedMotion } from '~/utils/spring'

/**
 * Two directives shared by every section.
 *
 * v-reveal  spring-driven scroll reveal, staggered within its section.
 * v-press   scale feedback on pointerdown (never on click - waiting for
 *           touch-up is what makes a button feel dead).
 *
 * The `js` class on <html> is what makes `[data-rv]{opacity:0}` apply, so
 * prerendered HTML and no-JS visitors still see all content.
*/
/**
 * Registered universally, not `.client`, because Vue's SSR renderer looks up
 * every custom directive during prerender and calling `getSSRProps` on an
 * undefined directive throws. The hooks below are `mounted`-only, which never
 * runs on the server, so guarding the module-level DOM access is enough.
*/
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) document.documentElement.classList.add('js')

  const reduced = import.meta.client && prefersReducedMotion()
  let io: IntersectionObserver | null = null
  const order = new WeakMap<Element, number>()

  const springIn = (el: HTMLElement, delay: number) => {
    if (reduced) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }
    const s = new Spring(0, { bounce: 0, response: 0.62 })
    s.onChange = (p) => {
      el.style.opacity = String(p)
      el.style.transform = `translate3d(0,${(1 - p) * 24}px,0)`
    }
    el.style.willChange = 'transform,opacity'
    window.setTimeout(() => s.to(1), delay)
    window.setTimeout(() => { el.style.willChange = 'auto' }, delay + 1400)
  }

  const observer = () => {
    if (io) return io
    io = new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        obs.unobserve(e.target)
        const i = order.get(e.target) ?? 0
        springIn(e.target as HTMLElement, Math.min(4, i) * 75)
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 })
    return io
  }

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      el.setAttribute('data-rv', '')
      // `immediate` = part of the hero's one orchestrated load stagger
      if (binding.value?.immediate) {
        springIn(el, 90 + (binding.value.index ?? 0) * 90)
        return
      }
      const section = el.closest('.sec, .ftr, .hero') ?? document.body
      const seen = (section as HTMLElement).dataset.rvCount
      const i = seen ? Number(seen) : 0
      ;(section as HTMLElement).dataset.rvCount = String(i + 1)
      order.set(el, binding.value?.index ?? i)
      observer().observe(el)
    },
    unmounted(el: HTMLElement) {
      io?.unobserve(el)
    },
  })

  nuxtApp.vueApp.directive('press', {
    mounted(el: HTMLElement, binding) {
      const to = binding.value ?? 0.955
      const s = new Spring(1, { bounce: 0, response: 0.25 })
      s.onChange = (x) => { el.style.transform = `scale(${x})` }
      const down = () => s.to(to)
      const up = () => s.to(1)
      el.addEventListener('pointerdown', down)
      for (const t of ['pointerup', 'pointercancel', 'pointerleave']) {
        el.addEventListener(t, up)
      }
    },
  })
})
