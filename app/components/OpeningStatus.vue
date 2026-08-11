<script setup lang="ts">
import { openingStatus, type Status } from '~/utils/hours'

/**
 * Answers the three questions a patient actually arrives with: are you
 * open, where are you, what's the number. One panel with divided cells -
 * not three floating cards under an already-floating hero card.
 *
 * Computed on the client only: the page is prerendered, so a server-rendered
 * "Otevřeno" would be frozen at build time and wrong for most visitors.
*/
const status = ref<Status>({ state: 'closed', text: '' })

let timer: number | undefined
onMounted(() => {
  const tick = () => { status.value = openingStatus() }
  tick()
  timer = window.setInterval(tick, 60_000)
})
onBeforeUnmount(() => { if (timer) window.clearInterval(timer) })
</script>

<template>
  <div v-reveal="{ immediate: true, index: 4 }" class="panel facts">
    <div class="fact" :data-state="status.text ? status.state : null">
      <span class="dot" />
      <span>
        <span class="k">Právě teď</span>
        <span
          class="v"
          :class="{ on: status.state === 'open', pause: status.state === 'pause' }"
        >{{ status.text || 'Ordinační hodiny' }}</span>
      </span>
    </div>

    <a v-press="0.99" class="fact" href="#kontakt">
      <IconGlyph name="pin" :size="19" />
      <span><span class="k">Adresa</span><span class="v">Stamicova 21, Praha 6</span></span>
    </a>

    <a v-press="0.99" class="fact" href="tel:+420734554553">
      <IconPhone :size="19" />
      <span><span class="k">Objednání</span><span class="v">+420 734 554 553</span></span>
    </a>
  </div>
</template>
