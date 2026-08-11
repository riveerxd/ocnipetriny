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
    <OpeningHoursSection />
    <TeamSection />
    <ProceduresSection />
    <TechnologySection />
    <ServicesSection />
    <ContactInfoSection />
  </div>
</template>
