<script setup lang="ts">
import { Spring, prefersReducedMotion } from '~/utils/spring'

interface Service { name: string; price: number; note?: string }

const groups: { title: string; sub: string; services: Service[] }[] = [
  {
    title: 'Mimo pojištění',
    sub: 'Ceny jsou konečné, platí se na místě.',
    services: [
      { name: 'Vyšetření na řidičský průkaz', price: 800 },
      { name: 'Vyšetření na řidičský průkaz pro seniory', price: 800 },
      { name: 'Vyšetření na zbrojní průkaz', price: 1500 },
      { name: 'Preventivní prohlídka pro zaměstnavatele', price: 1000, note: 'Cílené vyšetření pro zaměstnavatele nebo jinou nezdravotnickou instituci' },
      { name: 'Vyšetření OCT (sítnice, obě oči)', price: 700 },
      { name: 'Výpis z karty', price: 300 },
      { name: 'Sepsání potvrzení', price: 800, note: 'Které nesouvisí s léčebnou činností' },
      { name: 'Preventivní vyšetření samoplátce', price: 2000, note: 'Nepojištěný klient' },
    ],
  },
  {
    title: 'Plastická operace očních víček',
    sub: 'V lokální anestezii, po konzultaci a vyšetření.',
    services: [
      { name: 'Horní víčka', price: 17000 },
      { name: 'Dolní víčka', price: 17000 },
    ],
  },
]

const fmt = (n: number) => n.toLocaleString('cs-CZ')

/** Spring count-up when a price scrolls into view. */
const vPrice = {
  mounted(el: HTMLElement, binding: { value: number }) {
    const to = binding.value
    if (prefersReducedMotion()) { el.textContent = fmt(to); return }
    const io = new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        obs.unobserve(e.target)
        const s = new Spring(0, { response: 0.95 })
        s.onChange = (v) => { el.textContent = fmt(Math.round(v)) }
        window.setTimeout(() => s.to(to), 120)
      }
    }, { threshold: 0.6 })
    io.observe(el)
  },
}
</script>

<template>
  <section id="cenik" class="sec wrap">
    <div class="sec-hd">
      <h2 v-reveal class="h2">Co nehradí pojišťovna</h2>
      <p v-reveal class="lead">
        Standardní oftalmologická vyšetření jsou plně hrazena
        a spolupracujeme se všemi pojišťovnami. Níže je jen to, co si
        pacient platí sám.
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-5 lg:items-start">
      <div class="flex flex-col gap-4">
        <div v-for="g in groups" :key="g.title" v-reveal class="panel panel--pad">
          <div class="mb-5">
            <h3 class="h3">{{ g.title }}</h3>
            <p class="tiny mt-1">{{ g.sub }}</p>
          </div>
          <ul class="rows">
            <li v-for="s in g.services" :key="s.name" class="prow">
              <span class="n">
                {{ s.name }}
                <small v-if="s.note">{{ s.note }}</small>
              </span>
              <span class="p">
                <span v-price="s.price">{{ fmt(s.price) }}</span><span class="u">Kč</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- the one deliberately colour-flooded surface in the document -->
      <div v-reveal class="panel panel--pad panel--ink flex flex-col gap-5 items-start lg:sticky lg:top-28">
        <h3 class="h3">Spolupracujeme se všemi pojišťovnami</h3>
        <p>
          Běžné oftalmologické vyšetření, kontroly i diagnostika očních
          onemocnění jsou hrazeny z veřejného zdravotního pojištění.
          Nemusíte nic dopředu řešit, přineste jen kartičku.
        </p>
        <a v-press class="btn btn--light" href="tel:+420734554553">Zjistit u sestry</a>
      </div>
    </div>
  </section>
</template>
