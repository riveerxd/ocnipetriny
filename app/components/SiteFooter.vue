<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer id="footer" class="ftr">
    <div class="wrap">
      <div class="ftr-grid grid gap-8">
        <div>
          <a class="brand mb-4" href="#top">
            <BrandGlyph />
            <span><b>Oční</b><i>Petřiny</i></span>
          </a>
          <p style="max-width:26rem">
            Oční ordinace v Praze 6 na Petřinách. Moderní péče o zrak
            s lidským přístupem.
          </p>
        </div>

        <div>
          <h4>Ordinace</h4>
          <ul>
            <li>Oční Petřiny s.r.o.</li>
            <li>Stamicova 21</li>
            <li>162 00 Praha 6</li>
            <li>IČ: 17558379</li>
          </ul>
        </div>

        <div>
          <h4>Objednání</h4>
          <ul>
            <li><a href="tel:+420734554553">+420 734 554 553</a></li>
            <li><a href="mailto:sestra@ocnipetriny.cz">sestra@ocnipetriny.cz</a></li>
            <li><a href="#hodiny">Ordinační hodiny</a></li>
            <li><a href="#cenik">Ceník</a></li>
          </ul>
        </div>
      </div>

      <div class="ftr-legal">
        <span>© {{ year }} Oční Petřiny s.r.o. Všechna práva vyhrazena.</span>
        <span>
          Made by
          <a href="https://riveer.cz/" target="_blank" rel="noopener noreferrer">river</a>
        </span>
      </div>
    </div>
  </footer>
</template>
