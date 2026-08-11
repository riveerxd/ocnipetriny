<script setup lang="ts">
/**
 * Hairline-divided rows inside one panel. Six identical icon-on-top cards
 * is the single most recognisable AI-slop layout, so this is deliberately
 * the same primitive as every other section.
*/
const procedures = [
  {
    icon: 'eye',
    name: 'Komplexní oční vyšetření dětí a dospělých',
    text: 'Kompletní oftalmologické vyšetření včetně předpisu brýlové korekce, pro všechny věkové kategorie.',
  },
  {
    icon: 'search',
    name: 'Diagnostika chorob očního segmentu',
    text: 'Slzné cesty, rohovka, šedý zákal, makulární degenerace, glaukom, projevy diabetu a hypertenze, cévní patologie.',
  },
  {
    icon: 'surgery',
    name: 'Vyšetření a příprava k operacím',
    text: 'Předoperační příprava a objednání k operaci katarakty, glaukomu a sítnice včetně pooperačních kontrol u nás.',
  },
  {
    icon: 'shield',
    name: 'Preventivní a vstupní prohlídky',
    text: 'Vyšetření na řidičský a zbrojní průkaz i prohlídky pro zaměstnavatele podle konkrétních požadavků.',
  },
  {
    icon: 'chart',
    name: 'Nadstandardní diagnostika',
    text: 'Počítačový perimetr, OCT a pachymetr máme přímo v ordinaci. Nemusíte na ně nikam jinam.',
  },
  {
    icon: 'heart',
    name: 'Léčebné programy očních onemocnění',
    text: 'Dlouhodobé vedení léčby v úzké spolupráci s prestižními očními klinikami.',
  },
]
</script>

<template>
  <section id="zakroky" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Co u nás vyšetříme</h2>
      <p v-reveal class="lead">
        Od brýlí pro prvňáka po předoperační vyšetření katarakty. Co
        neuděláme sami, předáme spolupracující klinice a postaráme se
        o vás i po operaci.
      </p>
    </div>

    <div v-reveal class="panel panel--pad">
      <ul class="plist">
        <li v-for="p in procedures" :key="p.name">
          <IconGlyph :name="p.icon" />
          <div>
            <h3 class="h4">{{ p.name }}</h3>
            <p class="small mt-1.5">{{ p.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
