<script setup lang="ts">
import { Spring, Tracker, project, rubber } from '~/utils/spring'

/**
 * Draggable carousel: 1:1 finger tracking, momentum projection so a flick
 * lands where it is GOING, snap, rubber-banded edges, and the release
 * velocity handed to the spring so there is no seam between drag and
 * animation.
*/
const tech = [
  {
    icon: 'eye',
    label: 'Refrakce',
    name: 'Autokeratorefraktometr',
    text: 'Zjistí krátkozrakost, dalekozrakost i astigmatismus a změří parametry rohovky potřebné pro správný výběr kontaktních čoček. Obvykle první přístroj, na kterém u nás sednete.',
  },
  {
    icon: 'target',
    label: 'Zorné pole',
    name: 'Perimetr',
    text: 'Vyšetřuje zorné pole a mapuje tím funkci sítnice, zrakového nervu a zrakové dráhy až k centru vidění v mozku. Provádí se také u řidičů, kde je nutné ověřit periferní vidění.',
  },
  {
    icon: 'bolt',
    label: 'Zobrazení sítnice',
    name: 'OCT',
    text: 'Infračerveným světlem zobrazí tkáně v příčném průřezu. Pomáhá stanovit diagnózu, porovnávat vyšetření v čase, naplánovat léčbu a vyhodnotit její účinnost.',
  },
  {
    icon: 'pulse',
    label: 'Tloušťka rohovky',
    name: 'Pachymetr',
    text: 'Ultrazvukem měří tloušťku rohovky. Je klíčová pro správné vyhodnocení nitroočního tlaku u glaukomu a nezbytná i v refrakční chirurgii při rozhodování o způsobu operace.',
  },
]

const track = ref<HTMLElement>()
const rail = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)
let step: (dir: number) => void = () => {}

onMounted(() => {
  const el = track.value
  const bar = rail.value
  if (!el || !bar) return

  const s = new Spring(0, { response: 0.42 })
  let min = 0
  let snaps: number[] = [0]

  const measure = () => {
    const slides = [...el.children] as HTMLElement[]
    if (!slides.length) return
    const gap = parseFloat(getComputedStyle(el).gap) || 16
    const w = slides[0]!.getBoundingClientRect().width + gap
    const view = el.parentElement!.clientWidth
    min = Math.min(0, view - (slides.length * w - gap))
    snaps = [...new Set(slides.map((_, i) => Math.max(min, -i * w)))]
  }
  const draw = () => {
    el.style.transform = `translate3d(${s.x}px,0,0)`
    const p = min === 0 ? 0 : Math.min(1, Math.max(0, s.x / min))
    const vis = Math.min(1, el.parentElement!.clientWidth / el.scrollWidth)
    bar.style.width = `${Math.max(12, vis * 100)}%`
    bar.style.transform = `translate3d(${p * (100 / Math.max(vis, 0.12) - 100)}%,0,0)`
    atStart.value = s.x >= -1
    atEnd.value = s.x <= min + 1
  }
  s.onChange = draw
  const nearest = (v: number) => snaps.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a), snaps[0]!)

  let id: number | null = null
  let startX = 0
  let startY = 0
  let from = 0
  let moved = false
  let axis: 'x' | 'y' | null = null
  const tr = new Tracker()

  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    id = e.pointerId; startX = e.clientX; startY = e.clientY
    from = s.x; moved = false; axis = null
    tr.clear(); tr.add(e.clientX)
    s.halt()                                  // grab the in-flight value
    el.setPointerCapture(id)
    el.setAttribute('data-drag', '')
  })
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return
    const dx = e.clientX - startX
    const dy = e.clientY - startY
    if (!axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return   // hysteresis
      axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
      if (axis === 'y') { release(true); return }
    }
    moved = true
    tr.add(e.clientX)
    let next = from + dx
    const dim = el.parentElement!.clientWidth
    if (next > 0) next = rubber(next, dim)
    else if (next < min) next = min + rubber(next - min, dim)
    s.set(next)                                            // 1:1
  })
  function release(cancel = false) {
    if (id === null) return
    try { el.releasePointerCapture(id) } catch { /* already released */ }
    id = null
    el.removeAttribute('data-drag')
    if (cancel) { s.to(nearest(s.x)); return }
    const v = tr.velocity()
    const target = Math.max(min, Math.min(0, nearest(s.x + project(v))))
    s.tune({ bounce: Math.abs(v) > 250 ? 0.16 : 0, response: Math.abs(v) > 900 ? 0.5 : 0.42 })
    s.to(target, v)                                        // velocity handoff
  }
  el.addEventListener('pointerup', () => release())
  el.addEventListener('pointercancel', () => release(true))
  el.addEventListener('click', (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation() }
  }, true)
  el.addEventListener('dragstart', e => e.preventDefault())

  step = (dir: number) => {
    const i = snaps.indexOf(nearest(s.target))
    const j = Math.max(0, Math.min(snaps.length - 1, i + dir))
    s.tune({ bounce: 0, response: 0.44 })
    s.to(snaps[j]!)
  }
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  })

  measure(); draw()
  let rt: number | undefined
  const onResize = () => {
    if (rt) window.clearTimeout(rt)
    rt = window.setTimeout(() => {
      measure(); s.set(Math.max(min, Math.min(0, s.x))); draw()
    }, 120)
  }
  window.addEventListener('resize', onResize)
  document.fonts?.ready.then(() => { measure(); draw() })
  onBeforeUnmount(() => window.removeEventListener('resize', onResize))
})
</script>

<template>
  <section id="technologie" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Čtyři přístroje a k čemu jsou</h2>
      <p v-reveal class="lead">
        U každého přístroje najdete, co měří a proč vás na něj posíláme.
        Přetáhněte prstem nebo myší.
      </p>
    </div>

    <div class="relative">
      <div class="track-mask">
        <div
          ref="track"
          class="track"
          tabindex="0"
          role="region"
          aria-label="Přístroje, posuňte šipkami"
        >
          <article v-for="t in tech" :key="t.name" class="panel slide">
            <IconGlyph :name="t.icon" :size="24" />
            <p class="label">{{ t.label }}</p>
            <h3 class="h3">{{ t.name }}</h3>
            <p class="small">{{ t.text }}</p>
          </article>
        </div>
      </div>

      <div v-reveal class="carou-bar">
        <div class="rail"><i ref="rail" /></div>
        <div class="flex gap-2">
          <button v-press class="arrow" :aria-disabled="atStart" aria-label="Předchozí" @click="step(-1)">
            <IconGlyph name="chevL" :size="17" />
          </button>
          <button v-press class="arrow" :aria-disabled="atEnd" aria-label="Další" @click="step(1)">
            <IconGlyph name="chevR" :size="17" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
