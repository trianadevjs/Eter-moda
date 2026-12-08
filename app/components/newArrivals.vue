<script setup lang="ts">
// app/components/newArrivals.vue
withDefaults(defineProps<{ title?: string }>(), { title: 'Lo más nuevo' })

const { products } = useProducts()
const newest = products.slice(0, 4)
</script>

<template>
  <section class="new" aria-labelledby="new-title">
    <div class="head">
      <h2 id="new-title">{{ title }}</h2>
      <NuxtLink to="/coleccion" class="all">Ver todo</NuxtLink>
    </div>

    <ul class="grid">
      <li v-for="p in newest" :key="p.slug">
        <ProductCard :product="p" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.new { padding: clamp(32px, 5vw, 56px) clamp(16px, 4vw, 28px); background: #f2f2ee; color: #1c1c1c; }
.head, .grid { max-width: 1200px; margin-inline: auto; }
.head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 16px; }
h2 { margin: 0; font-size: 18px; font-weight: 500; }
.all { font-size: 13px; color: #2d4bff; text-decoration: none; }
.all:hover { text-decoration: underline; text-underline-offset: 4px; }
.all:focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }
.grid { list-style: none; margin-block: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

@media (max-width: 960px) { .grid { grid-template-columns: repeat(2, 1fr); } }
</style>