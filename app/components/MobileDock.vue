<script setup lang="ts">
import { Spring } from '~/utils/spring'

/** Hides on scroll down, springs back on scroll up. */
const dock = ref<HTMLElement>()

onMounted(() => {
  const el = dock.value
  if (!el) return
  const s = new Spring(0, { response: 0.4 })
  s.onChange = (v) => { el.style.transform = `translate3d(0,${v}px,0)` }

  let last = window.scrollY
  let hidden = false
  const onScroll = () => {
    const y = window.scrollY
    if (y > last + 6 && y > 340 && !hidden) {
      hidden = true
      s.tune({ bounce: 0, response: 0.36 })
      s.to(120)
    } else if (y < last - 6 && hidden) {
      hidden = false
      s.tune({ bounce: 0.14, response: 0.44 })
      s.to(0)
    }
    last = y
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <div ref="dock" class="dock">
    <a v-press class="btn" href="tel:+420734554553">
      <IconPhone :size="16" />
      Zavolat
    </a>
    <a v-press class="btn btn--ghost" href="#kontakt">Kontakt</a>
  </div>
</template>
