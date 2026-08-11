<script setup lang="ts">
/**
 * Rows inside one panel, not three cards in a row. The monogram is a
 * deliberate placeholder - three real headshots would do more for
 * conversion than anything else on this page.
*/
const team = [
  {
    initials: 'DP',
    name: 'MUDr. Drahoslava Petříková',
    role: 'Oční lékařka · vedoucí ordinace',
    note: 'Dlouholetá praxe v oftalmologii se zaměřením na komplexní péči o zrak a diagnostiku očních onemocnění.',
  },
  {
    initials: 'SA',
    name: 'MUDr. Samer Al Marei',
    role: 'Oftalmolog',
    note: 'Diagnostika a léčba onemocnění předního i zadního segmentu oka, předoperační vyšetření.',
  },
  {
    initials: 'HV',
    name: 'Hana Vorlová',
    role: 'Zdravotní sestra',
    note: 'Objednávání, příprava k vyšetření a kontakt, se kterým se domluvíte na termínu.',
  },
]
</script>

<template>
  <section id="tym" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Kdo vás vyšetří</h2>
      <p v-reveal class="lead">
        Vyšetří vás pokaždé stejný lékař, který zná vaši anamnézu
        i historii vašich kontrol.
      </p>
    </div>

    <div v-reveal class="panel panel--pad">
      <ul class="rows docs">
        <li v-for="m in team" :key="m.name">
          <span class="mono" aria-hidden="true">{{ m.initials }}</span>
          <div>
            <h3 class="h4">{{ m.name }}</h3>
            <p class="role">{{ m.role }}</p>
            <p class="small mt-2" style="max-width:52ch">{{ m.note }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
