<script setup lang="ts">
/**
 * Bare stroked glyphs. Deliberately no tile, no background, no border -
 * an icon in a bordered box inside a bordered card is the card-in-card tell.
*/
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 21 })

const PATHS: Record<string, string> = {
  eye: 'M2.5 12S6.6 5 12 5s9.5 7 9.5 7-4.1 7-9.5 7-9.5-7-9.5-7z',
  search: 'M21 21l-5.2-5.2',
  surgery: 'M12 3v6M9 6h6M6 21a3 3 0 003-3v-9H3v9a3 3 0 003 3zM18 21a3 3 0 003-3v-9h-6v9a3 3 0 003 3z',
  shield: 'M9 12.5l2 2 4.5-4.5|M12 2.8a12 12 0 01-8.6 3A12 12 0 003 9c0 5.6 3.8 10.3 9 11.6 5.2-1.3 9-6 9-11.6a12 12 0 00-.4-3.2 12 12 0 01-8.6-3z',
  chart: 'M3 17l4-8 4 5 3-6 4 9|M3 21h18',
  heart: 'M20.8 5.6a5 5 0 00-7.1 0L12 7.3l-1.7-1.7a5 5 0 10-7.1 7.1L12 21.5l8.8-8.8a5 5 0 000-7.1z',
  target: 'M12 3v3M12 18v3M3 12h3M18 12h3',
  bolt: 'M13 2L4.1 13.4a1 1 0 00.8 1.6H10l-1 7 8.9-11.4a1 1 0 00-.8-1.6H12l1-7z',
  pulse: 'M3 12h3l2-5 3 10 3-7 2 4h5',
  metro: 'M8 21h8M9 17l-1 4M15 17l1 4M5 11.5h14',
  tram: 'M4 6h16v9a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM4 10.5h16M8 21l1.5-4M16 21l-1.5-4M12 3v3',
  car: 'M5 17h14M6 17l-1-5 2-4h10l2 4-1 5M7 8V6h10v2',
  pin: 'M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  warn: 'M12 9v4M12 17h.01|M10.3 3.9L2.4 17.4A2 2 0 004.1 20.4h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  users: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2|M19 8v6M22 11h-6',
  news: 'M4 5h11a2 2 0 012 2v10a2 2 0 002 2H6a2 2 0 01-2-2V5z|M17 8h1a2 2 0 012 2v7M7 9h6M7 13h4',
  chevL: 'M15 6l-6 6 6 6',
  chevR: 'M9 6l6 6-6 6',
}

/** circles that can't be expressed as a path in the table above */
const CIRCLES: Record<string, [number, number, number][]> = {
  eye: [[12, 12, 3]],
  search: [[11, 11, 7]],
  shield: [],
  pin: [[12, 9, 2.5]],
  target: [[12, 12, 9], [12, 12, 4.5]],
  car: [[8, 17, 1.6], [16, 17, 1.6]],
  metro: [],
  users: [[9, 7, 4]],
}

const segments = computed(() => (PATHS[props.name] ?? PATHS.eye!).split('|'))
const circles = computed(() => CIRCLES[props.name] ?? [])
const extra = computed(() => (props.name === 'metro' ? 'M5 3h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z' : null))
</script>

<template>
  <svg
    class="g"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-if="extra" :d="extra" />
    <path v-for="(d, i) in segments" :key="i" :d="d" />
    <circle v-for="(c, i) in circles" :key="`c${i}`" :cx="c[0]" :cy="c[1]" :r="c[2]" />
  </svg>
</template>
