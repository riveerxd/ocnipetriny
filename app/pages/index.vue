<script setup lang="ts">
// Main page - Oční Petřiny
defineOgImage({
  component: 'OgImageTemplate',
  props: {
    subtitle: 'Moderní péče o váš zrak s lidským přístupem',
  },
  // Explicitly disable title capture to prevent page content leaking
  title: '',
  description: '',
})
</script>

<template>
  <div>
    <span id="top" />
    <HeroSection />
    <!-- Hours are hidden until the schedule is confirmed. Re-enabling is this
         line plus HOURS_CONFIRMED in app/utils/hours.ts, and the nav/dock/hero
         links back to #hodiny. -->
    <!-- <OpeningHoursSection /> -->
    <TeamSection />
    <ProceduresSection />
    <TechnologySection />
    <ServicesSection />
    <ContactInfoSection />
  </div>
</template>
