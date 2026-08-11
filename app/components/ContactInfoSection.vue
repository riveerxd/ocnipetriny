<script setup lang="ts">
/**
 * Contact + how to get there. The old site had no address, map or transit
 * anywhere above the footer, which is one of the top three things a patient
 * needs.
*/
const transit = [
  { icon: 'metro', title: 'Metro A, stanice Petřiny', note: 'Přibližně 5 minut chůze' },
  { icon: 'tram', title: 'Tramvaj, zastávka Petřiny', note: 'Přestup u stanice metra' },
  { icon: 'car', title: 'Autem', note: 'Parkování v modré zóně v okolí Stamicovy' },
  { icon: 'pin', title: 'Stamicova 21, 162 00 Praha 6', note: 'Oční Petřiny s.r.o. · IČ 17558379' },
]

const MAPS = 'https://www.google.com/maps/search/?api=1&query=Stamicova+21,+162+00+Praha+6'

/**
 * Keyless Google Maps embed, the same `output=embed` form nclinic.cz uses, with
 * the address swapped and `hl=cs` instead of `hl=en` for a Czech practice.
 *
 * `loading="lazy"` matters for more than bytes: the iframe is below the fold, so
 * the request to Google (and the cookies that come with it) is not made until a
 * visitor actually scrolls to the map.
 */
const MAP_EMBED
  = 'https://maps.google.com/maps?width=100%25&height=600&hl=cs'
    + '&q=Stamicova%2021,%20162%2000%20Praha%206%20(O%C4%8Dn%C3%AD%20Pet%C5%99iny)'
    + '&t=&z=16&ie=UTF8&iwloc=B&output=embed'
</script>

<template>
  <section id="kontakt" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Stamicova 21, Praha 6</h2>
      <p v-reveal class="lead">
        Pár minut od stanice metra Petřiny. Před vyšetřením očního pozadí vám
        rozkapeme zornice, takže po vyšetření nebudete moci řídit.
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-5">
      <div class="flex flex-col gap-4">
        <div v-reveal class="panel panel--pad">
          <ul class="rows trans">
            <li v-for="t in transit" :key="t.title">
              <IconGlyph :name="t.icon" :size="20" />
              <div>
                <h3 class="h4">{{ t.title }}</h3>
                <p class="tiny">{{ t.note }}</p>
              </div>
            </li>
          </ul>
          <div class="flex flex-wrap gap-2.5 mt-6">
            <a v-press class="btn" href="tel:+420734554553">+420 734 554 553</a>
            <a v-press class="btn btn--ghost" :href="MAPS" target="_blank" rel="noopener">
              Otevřít v mapách
            </a>
          </div>
        </div>

        <div v-reveal class="panel panel--pad">
          <p class="tiny mark">30. 9. 2025 · Aktuality</p>
          <h3 class="h4 mt-1">Přijímáme nové pacienty</h3>
          <p class="small mt-1.5">
            Ordinace má volnou kapacitu. Objednejte se telefonicky nebo
            e-mailem na
            <a href="mailto:sestra@ocnipetriny.cz" class="mark underline decoration-1 underline-offset-2">sestra@ocnipetriny.cz</a>.
          </p>
        </div>
      </div>

      <div v-reveal class="panel map">
        <iframe
          :src="MAP_EMBED"
          title="Mapa: Stamicova 21, 162 00 Praha 6"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        />
      </div>
    </div>
  </section>
</template>
