<script setup lang="ts">
// components/AppNavbar.vue
const route = useRoute()
const cartCount = useState<number>('cart-count', () => 0)
const menuOpen = ref(false)

const links = [
  { label: 'Hombre', to: '/hombre' },
  { label: 'Mujer', to: '/mujer' },
  { label: 'Colección', to: '/coleccion' },
  { label: 'Materiales', to: '/materiales' },
]

// Cierra el menú móvil al cambiar de página
watch(() => route.fullPath, () => { menuOpen.value = false })

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="header">
    <p class="announce">Envío gratis desde $1,500 MXN · Lotes de 200 piezas</p>

    <div class="bar">
      <NuxtLink to="/" class="logo" aria-label="ETER, inicio">ETER</NuxtLink>

      <nav class="links" aria-label="Principal">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
      </nav>

      <div class="actions">
        <button type="button" class="icon" aria-label="Buscar">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
          </svg>
        </button>

        <NuxtLink to="/" class="icon" :aria-label="`Bolsa, ${cartCount} productos`">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span v-if="cartCount" class="badge">{{ cartCount }}</span>
        </NuxtLink>

        <button
          type="button"
          class="icon burger"
          :aria-expanded="menuOpen"
          aria-controls="menu-movil"
          aria-label="Menú"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path v-if="!menuOpen" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>

    <nav v-show="menuOpen" id="menu-movil" class="mobile" aria-label="Menú móvil">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; background: #f2f2ee; color: #1c1c1c; border-bottom: 1px solid #d8d8d2; }
.announce { display: none; margin: 0; padding: 6px 16px; background: #1c1c1c; color: #f2f2ee; font-size: 11px; text-align: center; }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 14px clamp(16px, 4vw, 28px); }
.logo { font-size: 22px; font-weight: 500; letter-spacing: 3px; text-decoration: none; color: inherit; }
.links { display: flex; gap: 28px; margin-right: auto; margin-left: 48px; }
.links a, .mobile a { font-size: 13px; color: inherit; text-decoration: none; padding: 4px 0; border-bottom: 1.5px solid transparent; }
.links a:hover, .links a.router-link-active { border-color: #1c1c1c; }
.actions { display: flex; align-items: center; gap: 6px; }
.icon { position: relative; display: grid; place-items: center; width: 40px; height: 40px; border: 0; background: none; color: inherit; border-radius: 50%; cursor: pointer; }
.icon:hover { background: #e4e4df; }
.icon:focus-visible, .links a:focus-visible, .logo:focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }
.badge { position: absolute; top: 2px; right: 0; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: #2d4bff; color: #fff; font-size: 11px; line-height: 16px; text-align: center; }
.burger { display: none; }
.mobile { display: none; }

@media (max-width: 760px) {
  .links { display: none; }
  .burger { display: grid; }
  .mobile { display: flex; flex-direction: column; padding: 8px clamp(16px, 4vw, 28px) 20px; border-top: 1px solid #d8d8d2; }
  .mobile a { font-size: 18px; padding: 12px 0; border-bottom: 1px solid #e4e4df; }
}
</style>