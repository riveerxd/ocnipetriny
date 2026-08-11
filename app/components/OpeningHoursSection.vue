<script setup lang="ts">
import { HOURS, DAY_CS, hm, pragueNow } from '~/utils/hours'

const rows = [1, 2, 3, 4, 5].map(d => ({
  day: d,
  label: DAY_CS[d]!,
  slots: (HOURS[d] ?? []).map(s => `${hm(s[0])} – ${hm(s[1])}`),
}))

/** Today's highlight is client-only - a prerendered one would be stale. */
const today = ref(-1)
onMounted(() => { today.value = pragueNow().day })
const weekendToday = computed(() => today.value === 0 || today.value === 6)
</script>

<template>
  <section id="hodiny" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Ordinační hodiny</h2>
      <p v-reveal class="lead">
        Ordinujeme v pracovní dny. Objednáváme na konkrétní čas, takže se
        v čekárně netvoří fronta.
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-5">
      <div v-reveal class="panel panel--pad">
        <table class="hrs">
          <tbody>
            <tr v-for="r in rows" :key="r.day" :data-today="today === r.day ? '' : null">
              <th scope="row">{{ r.label }}</th>
              <td>
                <span v-if="!r.slots.length" class="shut">Zavřeno</span>
                <span v-for="s in r.slots" :key="s" class="t">{{ s }}</span>
              </td>
            </tr>
            <tr :data-today="weekendToday ? '' : null">
              <th scope="row">Sobota a neděle</th>
              <td><span class="shut">Zavřeno</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="flex flex-col gap-4">
        <div v-reveal class="panel panel--pad">
          <h3 class="h3">Přijímáme nové pacienty</h3>
          <p class="small mt-2">
            Máme volnou kapacitu. K registraci stačí jméno, rodné číslo
            a pojišťovna.
          </p>
          <div class="flex flex-wrap gap-2.5 mt-5">
            <a v-press class="btn btn--sm" href="tel:+420734554553">Zavolat</a>
            <a
              v-press
              class="btn btn--sm btn--ghost"
              href="mailto:sestra@ocnipetriny.cz?subject=Registrace%20nov%C3%A9ho%20pacienta"
            >Napsat e-mail</a>
          </div>
        </div>

        <div v-reveal class="panel panel--pad panel--warn">
          <h4 class="h4" style="color:var(--warn)">Dovolená a změny</h4>
          <p class="small mt-1.5" style="color:var(--fg-2)">
            Hodiny se během prázdnin a dovolených mění. Před cestou se nám
            prosím ozvěte.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
