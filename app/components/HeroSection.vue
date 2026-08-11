<script setup lang="ts">
import { Spring } from '~/utils/spring'

/**
 * Hero. The artwork is a pair of spectacles over a field of optotype
 * letters: blurred everywhere, sharp only through the lenses, and the sharp
 * region rides with the frame as the pointer moves.
 *
 * Two things that will bite anyone editing the SVG below:
 *  - <clipPath> may NOT contain a <g>. It is not a legal child in SVG 1.1
 *    and Chrome silently drops it, which makes the clip region empty and
 *    the whole sharp layer vanish. The rects carry the transform themselves.
 *  - <use> clones into a shadow tree that outside CSS selectors cannot
 *    target, so the two copies would render identically. fill is an
 *    inherited property, hence it is set on each wrapper <g>.
*/

const ROWS = [
  'C D E F L N O P T Z',
  'O P T Z H V E C D N',
  'F E L O P Z D T H C',
  'D N C T H E Z L P O',
  'Z V P L O F C H E T',
  'T H D E N C O Z F L',
  'L O F Z P V T E C D',
  'E C N H T D P F O Z',
]

const svg = ref<SVGSVGElement>()
const cap = ref<HTMLElement>()

onMounted(() => {
  const node = svg.value
  if (!node) return
  const clipRects = [...node.querySelectorAll<SVGRectElement>('clipPath rect')]
  const frame = node.querySelector<SVGGElement>('[data-frame]')
  if (!frame) return

  /* independent x/y springs - one spring on a 2D distance desyncs */
  const sx = new Spring(0, { bounce: 0.16, response: 0.5 })
  const sy = new Spring(0, { bounce: 0.16, response: 0.5 })
  const draw = () => {
    const t = `translate(${sx.x.toFixed(2)} ${sy.x.toFixed(2)})`
    for (const r of clipRects) r.setAttribute('transform', t)
    frame.setAttribute('transform', t)
  }
  sx.onChange = draw
  sy.onChange = draw

  let hinted = false
  const onMove = (e: PointerEvent) => {
    const r = node.getBoundingClientRect()
    if (!r.width) return
    /* map the pointer into viewBox units, then clamp to the margin the
       frame actually has (it spans x 30-210, y 72–126 of a 240×200 box)
       so it can never clip against the panel edge */
    const vx = ((e.clientX - r.left) / r.width - 0.5) * 240
    const vy = ((e.clientY - r.top) / r.height - 0.5) * 200
    sx.to(Math.max(-26, Math.min(26, vx)))
    sy.to(Math.max(-28, Math.min(28, vy)))

    if (!hinted && cap.value) {
      hinted = true
      cap.value.style.transition = 'opacity .6s'
      cap.value.style.opacity = '0'
    }
  }
  const onLeave = () => { sx.to(0); sy.to(0) }

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerleave', onLeave)
  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerleave', onLeave)
  })
})
</script>

<template>
  <section id="hero" class="hero wrap">
    <div class="hero-card">
      <div class="hero-body">
        <h1 v-reveal="{ immediate: true, index: 0 }" class="h1">
          Rozostřeno?<br><span class="accent">Zaostříme.</span>
        </h1>

        <p v-reveal="{ immediate: true, index: 1 }" class="lead" style="max-width:29rem">
          Malá oční ordinace na Petřinách. Komplexní vyšetření, OCT, perimetr
          i pachymetr. Vždy u stejného lékaře, který si vás pamatuje.
        </p>

        <div v-reveal="{ immediate: true, index: 2 }" class="hero-cta">
          <a v-press class="btn" href="tel:+420734554553">
            <IconPhone />
            Objednat se
          </a>
          <a v-press class="btn btn--ghost" href="#kontakt">
            Kde nás najdete
            <IconGlyph name="arrow" :size="17" />
          </a>
        </div>

        <p v-reveal="{ immediate: true, index: 3 }" class="hero-place">
          <IconGlyph name="pin" :size="16" style="margin-top:.25em" />
          <span><b>Stamicova 21, Praha 6</b>, pět minut od metra Petřiny</span>
        </p>
      </div>

      <div v-reveal="{ immediate: true, index: 2 }" class="hero-art">
        <div class="art specs">
          <svg
            ref="svg"
            viewBox="0 0 240 200"
            role="img"
            aria-label="Brýle, které zaostří rozmazané písmo"
          >
            <defs>
              <filter id="specs-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
              <!-- no <g> in here on purpose - see the note in <script> -->
              <clipPath id="specs-lenses">
                <rect x="46" y="72" width="70" height="54" rx="21" />
                <rect x="124" y="72" width="70" height="54" rx="21" />
              </clipPath>
              <g id="specs-field" text-anchor="start">
                <text
                  v-for="(row, i) in ROWS"
                  :key="i"
                  class="field"
                  x="6"
                  :y="22 + i * 24"
                  textLength="228"
                  lengthAdjust="spacing"
                >{{ row }}</text>
              </g>
            </defs>

            <!-- the world, out of focus -->
            <g filter="url(#specs-soft)" fill="#4E8D05" opacity=".2">
              <use href="#specs-field" />
            </g>
            <!-- and sharp, but only through the lenses. the clean plate is
                 what makes the correction read at all -->
            <g clip-path="url(#specs-lenses)">
              <rect x="0" y="0" width="240" height="200" fill="#FCFEF8" />
              <g fill="#1E3506"><use href="#specs-field" /></g>
            </g>

            <g data-frame>
              <rect class="frame" x="46" y="72" width="70" height="54" rx="21" />
              <rect class="frame" x="124" y="72" width="70" height="54" rx="21" />
              <rect class="frame-in" x="51" y="77" width="60" height="44" rx="17" />
              <rect class="frame-in" x="129" y="77" width="60" height="44" rx="17" />
              <path class="frame" d="M116 86q4-5 8 0" />
              <path class="frame" d="M46 84 30 76" />
              <path class="frame" d="M194 84l16-8" />
            </g>
          </svg>
          <p ref="cap" class="art-cap">Posuňte kurzor. Ostro je jen skrz brýle.</p>
        </div>
      </div>
    </div>

    <OpeningStatus />
  </section>
</template>
