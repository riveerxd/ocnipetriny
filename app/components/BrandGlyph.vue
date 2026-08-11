<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 36 })
</script>

<template>
  <svg
    class="glyph"
    :width="size"
    :height="size * 25 / 36"
    viewBox="0 0 38 26"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M1.6 13S8.4 2.2 19 2.2c7.2 0 12.6 5 15.4 8.6"
      stroke="currentColor" stroke-width="2.8" stroke-linecap="round"
    />
    <path
      d="M36.4 13S29.6 23.8 19 23.8c-7.2 0-12.6-5-15.4-8.6"
      stroke="currentColor" stroke-width="2.8" stroke-linecap="round"
    />
    <circle cx="19" cy="13" r="5.8" fill="currentColor" />
  </svg>
</template>
