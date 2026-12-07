<script setup lang="ts">
// components/ShopByCategory.vue
withDefaults(defineProps<{
  title?: string
}>(), {
  title: 'Compra por prenda',
})

const categories = [
  { label: 'Camisetas', to: '/' },
  { label: 'Pantalones', to: '/' },
  { label: 'Chaquetas', to: '/' },
  { label: 'Sudaderas', to: '/' },
]
</script>

<template>
  <section class="categories" aria-labelledby="categories-title">
    <h2 id="categories-title">{{ title }}</h2>

    <ul class="grid">
      <li v-for="c in categories" :key="c.to">
        <NuxtLink :to="c.to" class="tile">
          <span>{{ c.label }}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.categories { padding: clamp(32px, 5vw, 56px) clamp(16px, 4vw, 28px); background: #f2f2ee; color: #1c1c1c; }
h2 { margin: 0 0 16px; font-size: 18px; font-weight: 500; max-width: 1200px; margin-inline: auto; }
.grid { list-style: none; margin: 0 auto; padding: 0; max-width: 1200px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.tile { display: flex; align-items: center; justify-content: space-between; height: 56px; padding: 0 16px; border-radius: 4px; background: #e4e4df; color: inherit; font-size: 14px; text-decoration: none; transition: background 0.2s, color 0.2s; }
.tile svg { transition: transform 0.2s; }
.tile:hover { background: #1c1c1c; color: #f2f2ee; }
.tile:hover svg { transform: translateX(4px); }
.tile:focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }

@media (max-width: 760px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .tile, .tile svg { transition: none; }
}
</style>