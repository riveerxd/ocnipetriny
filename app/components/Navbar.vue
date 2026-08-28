<script setup lang="ts">
import { Spring, Tracker, rubber } from '~/utils/spring'

const SECTIONS = [
  { id: 'tym', label: 'Tým', note: '3 lidé' },
  { id: 'zakroky', label: 'Zákroky', note: '6 oblastí' },
  { id: 'technologie', label: 'Technologie', note: '4 přístroje' },
  { id: 'cenik', label: 'Ceník', note: 'Mimo pojištění' },
  { id: 'kontakt', label: 'Kontakt', note: 'Praha 6' },
]

const nav = ref<HTMLElement>()
const links = ref<HTMLElement>()
const pill = ref<HTMLElement>()
const sheet = ref<HTMLElement>()
const scrim = ref<HTMLElement>()
const closeBtn = ref<HTMLButtonElement>()
const burgerBtn = ref<HTMLButtonElement>()
const open = ref(false)
const current = ref('')

let cleanup: (() => void)[] = []
let setSheet: (v: boolean, restoreFocus?: boolean) => void = () => {}

onMounted(() => {
  /* header material once content is behind it */
  const onScroll = () => nav.value?.toggleAttribute('data-stuck', window.scrollY > 10)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  cleanup.push(() => window.removeEventListener('scroll', onScroll))

  /*  indicator: independent x and width springs. A single spring on a
       2D distance desyncs as soon as the axes have different velocities.  */
  const box = links.value
  const el = pill.value
  if (box && el) {
    const items = [...box.querySelectorAll('a')]
    const sx = new Spring(0, { response: 0.34 })
    const sw = new Spring(0, { response: 0.34 })
    const so = new Spring(0, { response: 0.3 })
    const draw = () => {
      el.style.transform = `translate3d(${sx.x}px,0,0)`
      el.style.width = `${sw.x}px`
      el.style.opacity = String(so.x)
    }
    sx.onChange = draw; sw.onChange = draw; so.onChange = draw

    let anchor: HTMLAnchorElement | null = null
    const moveTo = (a: HTMLAnchorElement | null, instant = false) => {
      if (!a) return
      const r = a.getBoundingClientRect()
      const b = box.getBoundingClientRect()
      if (instant && so.x === 0) { sx.set(r.left - b.left); sw.set(r.width) }
      else { sx.to(r.left - b.left); sw.to(r.width) }
      so.to(1)
    }
    for (const a of items) {
      a.addEventListener('pointerenter', () => moveTo(a, !anchor))
      a.addEventListener('focus', () => moveTo(a, !anchor))
    }
    const leave = () => { anchor ? moveTo(anchor) : so.to(0) }
    box.addEventListener('pointerleave', leave)

    const spy = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue
        current.value = e.target.id
        anchor = items.find(a => a.hash === `#${e.target.id}`) ?? null
        moveTo(anchor)
      }
    }, { rootMargin: '-45% 0px -50% 0px' })
    for (const s of SECTIONS) {
      const node = document.getElementById(s.id)
      if (node) spy.observe(node)
    }
    cleanup.push(() => spy.disconnect())
  }

  /* sheet: springs open, drag up to dismiss */
  const sh = sheet.value
  if (sh) {
    const y = new Spring(0, { response: 0.4 })
    const o = new Spring(0, { response: 0.32 })
    let h = 0
    const draw = () => {
      sh.style.transform = `translate3d(0,${y.x}px,0)`
      sh.style.opacity = String(o.x)
    }
    y.onChange = draw; o.onChange = draw

    /* `restoreFocus` is for dismissals that go nowhere (Escape, the X, the
       scrim). A tap on a section link must NOT pull focus back to the burger,
       because focus belongs with the anchor the visitor just followed. */
    setSheet = (v: boolean, restoreFocus = false) => {
      open.value = v
      if (v) {
        sh.setAttribute('data-on', '')
        h = sh.offsetHeight + 24
        y.set(-h); o.set(0)
        y.tune({ bounce: 0.14, response: 0.46 })
        y.to(0); o.to(1)
        closeBtn.value?.focus({ preventScroll: true })
      } else {
        y.tune({ bounce: 0, response: 0.34 })
        y.to(-(h || sh.offsetHeight + 24)); o.to(0)
        window.setTimeout(() => { if (!open.value) sh.removeAttribute('data-on') }, 400)
        if (restoreFocus) burgerBtn.value?.focus({ preventScroll: true })
      }
    }

    let id: number | null = null
    let sy = 0
    let from = 0
    const tr = new Tracker()
    sh.addEventListener('pointerdown', (e) => {
      if ((e.target as HTMLElement).closest('a,button')) return
      id = e.pointerId; sy = e.clientY; from = y.x
      tr.clear(); tr.add(e.clientY)
      y.halt()
      sh.setPointerCapture(id)
    })
    sh.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return
      tr.add(e.clientY)
      const dy = e.clientY - sy
      y.set(dy < 0 ? from + dy : from + rubber(dy, 240))
    })
    const rel = () => {
      if (id === null) return
      try { sh.releasePointerCapture(id) } catch { /* already released */ }
      id = null
      const v = tr.velocity()
      /* velocity SIGN decides; position only breaks the tie */
      if (v < -320 || (v < 200 && y.x < -h * 0.32)) {
        y.tune({ bounce: 0, response: 0.3 }); setSheet(false)
      } else {
        y.tune({ bounce: 0.16, response: 0.42 }); y.to(0, v); o.to(1)
      }
    }
    sh.addEventListener('pointerup', rel)
    sh.addEventListener('pointercancel', rel)
  }

  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value) setSheet(false, true) }
  window.addEventListener('keydown', onKey)
  cleanup.push(() => window.removeEventListener('keydown', onKey))
})

const toggle = () => setSheet(!open.value, open.value)
const close = () => setSheet(false)
const dismiss = () => setSheet(false, true)

onBeforeUnmount(() => { for (const fn of cleanup) fn(); cleanup = [] })
</script>

<template>
  <header ref="nav" class="nav">
    <div class="wrap">
      <div class="nav-in">
        <a class="brand" href="#top" aria-label="Oční Petřiny, zpět na začátek">
          <BrandGlyph />
          <span><b>Oční</b><i>Petřiny</i></span>
        </a>

        <nav ref="links" class="links" aria-label="Hlavní navigace">
          <div ref="pill" class="nav-pill" />
          <a
            v-for="s in SECTIONS"
            :key="s.id"
            :href="`#${s.id}`"
            :data-on="current === s.id ? '' : null"
          >{{ s.label }}</a>
        </nav>

        <a v-press class="btn btn--sm" href="tel:+420734554553">
          <IconPhone :size="15" />
          <span>734&nbsp;554&nbsp;553</span>
        </a>

        <button
          ref="burgerBtn"
          v-press
          class="burger"
          :aria-expanded="open"
          aria-controls="site-sheet"
          aria-label="Nabídka"
          @click="toggle"
        >
          <span /><span /><span />
        </button>
      </div>
    </div>

    <div ref="scrim" class="scrim" :data-on="open ? '' : null" @click="dismiss" />

    <aside id="site-sheet" ref="sheet" class="sheet" aria-label="Nabídka">
      <div class="grip" />
      <div class="flex items-center justify-between h-10 px-1">
        <span class="tiny">Nabídka</span>
        <!-- burger--x, not hand-typed inline transforms: the offset has to stay
             tied to the bar height and gap or the arms stop meeting -->
        <button ref="closeBtn" v-press class="burger burger--x" aria-label="Zavřít" @click="dismiss">
          <span /><span /><span />
        </button>
      </div>
      <nav class="mt-2" aria-label="Nabídka sekcí">
        <a
          v-for="s in SECTIONS"
          :key="s.id"
          v-press="0.975"
          :href="`#${s.id}`"
          @click="close"
        >
          <span>{{ s.label }}</span>
          <span class="meta">
            <span class="tiny">{{ s.note }}</span>
            <IconGlyph name="chevR" :size="16" />
          </span>
        </a>
      </nav>
    </aside>
  </header>
</template>
