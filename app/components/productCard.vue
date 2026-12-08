<script setup lang="ts">
// app/components/productCard.vue
import type { Product } from '~/composables/useProducts'

defineProps<{ product: Product }>()

const { formatMoney } = useProducts()
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/producto/${product.slug}`" class="shot" :style="{ background: product.bg }" :aria-label="product.name">
      <span v-if="product.tag" class="tag" :class="{ dark: product.tag === 'Nuevo' }">{{ product.tag }}</span>
      <GarmentShape :kind="product.kind" :color="product.colors[0].hex" />
    </NuxtLink>

    <div class="info">
      <NuxtLink :to="`/producto/${product.slug}`" class="name">{{ product.name }}</NuxtLink>
      <p class="material">{{ product.material }}</p>
      <p class="price">{{ formatMoney(product.price) }}</p>

      <div class="foot">
        <span class="swatches" aria-label="Colores disponibles">
          <i v-for="c in product.colors" :key="c.hex" :style="{ background: c.hex }" :title="c.name" />
        </span>
        <NuxtLink :to="`/producto/${product.slug}`" class="pick">Elegir talla</NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card { color: #1c1c1c; }
.shot { position: relative; display: grid; place-items: center; aspect-ratio: 3 / 4; overflow: hidden; }
.shot svg { width: 62%; height: auto; transition: transform 0.3s; }
.card:hover .shot svg { transform: scale(1.05); }
.tag { position: absolute; top: 8px; left: 8px; padding: 3px 10px; background: #2d4bff; color: #fff; font-size: 11px; }
.tag.dark { background: #1c1c1c; color: #f2f2ee; }
.info { padding-top: 12px; }
.name { font-size: 14px; font-weight: 500; color: inherit; text-decoration: none; }
.name:hover { text-decoration: underline; text-underline-offset: 3px; }
.material { margin: 2px 0 0; font-size: 12px; color: #5a5a55; }
.price { margin: 8px 0 0; font-size: 14px; }
.foot { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
.swatches { display: flex; gap: 6px; }
.swatches i { width: 12px; height: 12px; border-radius: 50%; border: 1px solid #b8b8b0; }
.pick { padding: 8px 16px; border: 1px solid #1c1c1c; border-radius: 999px; color: inherit; font-size: 13px; text-decoration: none; transition: background 0.2s, color 0.2s; }
.pick:hover { background: #1c1c1c; color: #f2f2ee; }
.shot:focus-visible, .name:focus-visible, .pick:focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .shot svg, .pick { transition: none; }
  .card:hover .shot svg { transform: none; }
}
</style>