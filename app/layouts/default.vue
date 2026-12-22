<template>
  <div>
    <a class="skip" href="#main">Přejít na obsah</a>

    <!-- ambient field: the page's only atmosphere -->
    <div class="amb" aria-hidden="true"><i /><i /><i /></div>

    <Navbar />
    <HolidayPopup />

    <div class="relative z-[1]">
      <main id="main">
        <slot />
      </main>
      <SiteFooter />
    </div>

    <MobileDock />
  </div>
</template>
