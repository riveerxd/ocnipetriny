<script setup lang="ts">
const { visible, dismiss } = useHolidayPopup()
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-3"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 -translate-y-3"
  >
    <section v-if="visible" aria-label="Vánoční provoz" class="panel holiday-pop flex items-start gap-3">
      <div class="min-w-0 flex-1">
        <p class="h4">Vánoční provoz</p>
        <p class="small mt-1 [&>strong]:font-semibold [&>strong]:text-[color:var(--fg)]">
          Od <strong>{{ HOLIDAY_FROM }}</strong> do <strong>{{ HOLIDAY_TO }}</strong> máme zavřeno. Otevíráme v pondělí <strong class="whitespace-nowrap">{{ HOLIDAY_REOPENS }}</strong>. Přejeme Vám krásné svátky.
        </p>
      </div>
      <button type="button" aria-label="Zavřít oznámení" class="flex h-11 w-11 flex-shrink-0 items-center justify-center -mr-2 -mt-2 rounded-full text-[color:var(--muted)] transition-colors hover:bg-[color:var(--b50)] hover:text-[color:var(--b700)]" @click="dismiss">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </section>
  </Transition>
</template>
