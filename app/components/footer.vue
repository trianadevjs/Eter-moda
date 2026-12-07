<script setup lang="ts">
// components/AppFooter.vue
const year = new Date().getFullYear()

const columns = [
  {
    title: 'Comprar',
    links: [
      { label: 'Hombre', to: '/' },
      { label: 'Mujer', to: '/' },
      { label: 'Colección', to: '/' },
      { label: 'Lo más nuevo', to: '/' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { label: 'Envíos', to: '/' },
      { label: 'Cambios y devoluciones', to: '/' },
      { label: 'Guía de tallas', to: '/' },
      { label: 'Contacto', to: '/' },
    ],
  },
  {
    title: 'ETER',
    links: [
      { label: 'Materiales', to: '/' },
      { label: 'Reparación gratis', to: '/' },
      { label: 'Nosotros', to: '/' },
    ],
  },
]

const email = ref('')
const message = ref('')

function subscribe() {
  const valid = /^\S+@\S+\.\S+$/.test(email.value.trim())
  message.value = valid
    ? 'Listo. Te avisaremos del próximo lote.'
    : 'Escribe un correo válido, por ejemplo nombre@correo.com.'
  if (valid) email.value = ''
  // Aquí conecta tu servicio real (Mailchimp, Resend, tu API, etc.)
}
</script>

<template>
  <footer class="footer">
    <div class="top">
      <div class="brand">
        <NuxtLink to="/" class="logo" aria-label="ETER, inicio">ETER</NuxtLink>
        <p class="tagline">Hecho para durar. Pocas piezas, bien hechas.</p>

        <form class="news" novalidate @submit.prevent="subscribe">
          <label for="footer-email" class="sr">Tu correo</label>
          <input id="footer-email" v-model="email" type="email" placeholder="Tu correo" autocomplete="email" />
          <button type="submit">Suscribirme</button>
        </form>
        <p class="msg" role="status">{{ message }}</p>
      </div>

      <nav v-for="col in columns" :key="col.title" class="col" :aria-label="col.title">
        <h3>{{ col.title }}</h3>
        <ul>
          <li v-for="l in col.links" :key="l.to">
            <NuxtLink :to="l.to">{{ l.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="bottom">
      <span>© {{ year }} MAREA, Torreón, Coahuila.</span>
      <div class="legal">
        <NuxtLink to="/">Privacidad</NuxtLink>
        <NuxtLink to="/">Términos</NuxtLink>
        <a href="https://www.instagram.com/eter_moda/" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: #1c1c1c; color: #f2f2ee; padding: clamp(40px, 6vw, 72px) clamp(16px, 4vw, 28px) 24px; }
.top { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 40px; max-width: 1200px; margin: 0 auto; }
.logo { font-size: 22px; font-weight: 500; letter-spacing: 3px; color: inherit; text-decoration: none; }
.tagline { margin: 12px 0 20px; font-size: 14px; color: #b8b8b0; max-width: 32ch; }
.news { display: flex; gap: 8px; max-width: 360px; }
.news input { flex: 1; min-width: 0; padding: 12px 16px; border-radius: 999px; border: 1px solid #5a5a55; background: transparent; color: inherit; font: inherit; font-size: 14px; }
.news input::placeholder { color: #8a8a85; }
.news button { border: 0; border-radius: 999px; padding: 12px 20px; background: #f2f2ee; color: #1c1c1c; font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
.news button:hover { background: #2d4bff; color: #fff; }
.msg { min-height: 1.4em; margin: 10px 0 0; font-size: 12px; color: #b8b8b0; }
.col h3 { margin: 0 0 14px; font-size: 13px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; color: #8a8a85; }
.col ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.col a, .legal a { color: inherit; text-decoration: none; font-size: 14px; }
.col a:hover, .legal a:hover { text-decoration: underline; text-underline-offset: 4px; }
.bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; max-width: 1200px; margin: 48px auto 0; padding-top: 20px; border-top: 1px solid #33332f; font-size: 12px; color: #8a8a85; }
.legal { display: flex; gap: 20px; }
.legal a { font-size: 12px; color: #b8b8b0; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
a:focus-visible, button:focus-visible, input:focus-visible { outline: 2px solid #7b86ff; outline-offset: 2px; }

@media (max-width: 860px) {
  .top { grid-template-columns: 1fr 1fr; }
  .brand { grid-column: 1 / -1; }
}
</style>