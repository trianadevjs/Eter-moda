<script setup lang="ts">
// app/pages/producto/[slug].vue

// Remonta la página al cambiar de producto (por ejemplo desde "Completa el look")
definePageMeta({ key: (route) => route.fullPath })

const route = useRoute()
const { products, getBySlug, formatMoney } = useProducts()
const cartCount = useState<number>('cart-count', () => 0)

const product = getBySlug(String(route.params.slug))
if (!product) {
  throw createError({ statusCode: 404, statusMessage: 'Producto no encontrado', fatal: true })
}

useSeoMeta({
  title: `${product.name} | ETER`,
  description: `${product.name}. ${product.material}. Lotes pequeños, hecho para durar.`,
})

const colorIndex = ref(0)
const size = ref<string | null>(null)
const sizeError = ref(false)
const added = ref(false)
const view = ref(0)

const currentColor = computed(() => product.colors[colorIndex.value])

const views = [
  { label: 'Frente', bg: product.bg, zoom: 1 },
  { label: 'Detalle', bg: '#cfcfc9', zoom: 1.7 },
  { label: 'Espalda', bg: '#c4c4be', zoom: 1 },
]

const related = products.filter((p) => p.slug !== product.slug).slice(0, 4)

function pickSize(s: string) {
  size.value = s
  sizeError.value = false
}

function addToBag() {
  if (!size.value) {
    sizeError.value = true
    return
  }
  cartCount.value++
  added.value = true
  setTimeout(() => (added.value = false), 1500)
}
</script>

<template>
  <main class="pdp">
    <nav class="crumbs" aria-label="Ruta">
      <NuxtLink to="/">Inicio</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink to="/coleccion">{{ product.category }}</NuxtLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ product.name }}</span>
    </nav>

    <div class="layout">
      <!-- Galería -->
      <div class="gallery">
        <div class="main" :style="{ background: views[view].bg }">
          <span v-if="product.tag" class="tag" :class="{ dark: product.tag === 'Nuevo' }">{{ product.tag }}</span>
          <GarmentShape
            class="shape"
            :kind="product.kind"
            :color="currentColor.hex"
            :style="{ transform: `scale(${views[view].zoom})` }"
          />
        </div>

        <div class="thumbs" role="group" aria-label="Vistas del producto">
          <button
            v-for="(v, i) in views"
            :key="v.label"
            type="button"
            class="thumb"
            :class="{ on: i === view }"
            :style="{ background: v.bg }"
            :aria-label="`Ver ${v.label}`"
            :aria-pressed="i === view"
            @click="view = i"
          >
            <GarmentShape :kind="product.kind" :color="currentColor.hex" />
          </button>
        </div>
      </div>

      <!-- Información -->
      <div class="info">
        <p class="lot">{{ product.tag ?? 'Colección Otoño/Invierno 26' }}</p>
        <h1>{{ product.name }}</h1>
        <p class="material">{{ product.material }}</p>
        <p class="price">{{ formatMoney(product.price) }} <small>IVA incluido</small></p>

        <p class="label">Color: <strong>{{ currentColor.name }}</strong></p>
        <div class="colors" role="group" aria-label="Color">
          <button
            v-for="(c, i) in product.colors"
            :key="c.hex"
            type="button"
            class="dot"
            :class="{ on: i === colorIndex }"
            :aria-label="c.name"
            :aria-pressed="i === colorIndex"
            @click="colorIndex = i"
          >
            <i :style="{ background: c.hex }" />
          </button>
        </div>

        <div class="label row">
          <span>Talla: <strong>{{ size ?? 'elige una' }}</strong></span>
          <NuxtLink to="/tallas" class="guide">Guía de tallas</NuxtLink>
        </div>
        <div class="sizes" role="group" aria-label="Talla">
          <button
            v-for="s in product.sizes"
            :key="s"
            type="button"
            class="size"
            :class="{ on: size === s }"
            :disabled="product.soldOut.includes(s)"
            :aria-pressed="size === s"
            :aria-label="product.soldOut.includes(s) ? `${s}, agotada` : s"
            @click="pickSize(s)"
          >
            {{ s }}
          </button>
        </div>
        <p v-if="product.fitNote" class="fit">{{ product.fitNote }}</p>
        <p v-if="sizeError" class="error" role="alert">Elige una talla para continuar.</p>

        <!-- <button type="button" class="buy" @click="addToBag">
          {{ added ? 'Agregado a la bolsa' : 'Agregar a la bolsa' }}
        </button>
        <button type="button" class="fav">Guardar en favoritos</button>

        <ul class="perks">
          <li>Envío gratis desde $1,500 MXN</li>
          <li>Cambios en 30 días</li>
        </ul> -->
      </div>
    </div>

    <!-- Acordeón -->
    <div class="accordion">
      <details open>
        <summary>Detalles de la prenda</summary>
        <ul><li v-for="d in product.details" :key="d">{{ d }}</li></ul>
      </details>
      <details>
        <summary>Materiales y cuidado</summary>
        <ul><li v-for="d in product.care" :key="d">{{ d }}</li></ul>
      </details>
      <details>
        <summary>Envíos y cambios</summary>
        <ul><li v-for="d in product.shipping" :key="d">{{ d }}</li></ul>
      </details>
    </div>

    <!-- Completa el look -->
    <section class="related" aria-labelledby="related-title">
      <div class="head">
        <h2 id="related-title">Completa el look</h2>
        <NuxtLink to="/coleccion" class="all">Ver todo</NuxtLink>
      </div>
      <ul class="grid">
        <li v-for="p in related" :key="p.slug"><ProductCard :product="p" /></li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.pdp { background: #f2f2ee; color: #1c1c1c; padding: 20px clamp(16px, 4vw, 28px) clamp(40px, 6vw, 72px); }
.crumbs, .layout, .accordion, .related { max-width: 1200px; margin-inline: auto; }
.crumbs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; font-size: 12px; color: #5a5a55; }
.crumbs a { color: inherit; text-decoration: none; }
.crumbs a:hover { text-decoration: underline; }
.crumbs [aria-current] { color: #1c1c1c; font-weight: 500; }

.layout { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(24px, 5vw, 64px); align-items: start; }

/* Galería */
.main { position: relative; display: grid; place-items: center; aspect-ratio: 4 / 5; overflow: hidden; }
.shape { width: 62%; height: auto; transition: transform 0.3s; }
.tag { position: absolute; top: 12px; left: 12px; padding: 4px 12px; background: #2d4bff; color: #fff; font-size: 11px; z-index: 1; }
.tag.dark { background: #1c1c1c; color: #f2f2ee; }
.thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 12px; }
.thumb { display: grid; place-items: center; height: 76px; padding: 6px; border: 2px solid transparent; cursor: pointer; overflow: hidden; }
.thumb svg { height: 100%; width: auto; }
.thumb.on { border-color: #1c1c1c; }

/* Info */
.lot { margin: 0 0 8px; font-size: 11px; color: #2d4bff; }
h1 { margin: 0; font-size: clamp(26px, 3.4vw, 34px); font-weight: 500; letter-spacing: -0.02em; }
.material { margin: 6px 0 0; font-size: 14px; color: #5a5a55; }
.price { margin: 18px 0 24px; font-size: 24px; font-weight: 500; }
.price small { margin-left: 8px; font-size: 12px; font-weight: 400; color: #5a5a55; }
.label { margin: 0 0 10px; font-size: 13px; }
.label.row { display: flex; justify-content: space-between; margin-top: 24px; }
.guide { color: #2d4bff; font-size: 12px; }
.colors { display: flex; gap: 10px; }
.dot { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 1.5px solid transparent; border-radius: 50%; background: none; cursor: pointer; }
.dot i { width: 26px; height: 26px; border-radius: 50%; border: 1px solid #b8b8b0; }
.dot.on { border-color: #1c1c1c; }
.sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(48px, 1fr)); gap: 8px; }
.size { height: 44px; border: 1px solid #b8b8b0; border-radius: 4px; background: none; color: #1c1c1c; font: inherit; font-size: 13px; cursor: pointer; }
.size:hover:not(:disabled) { border-color: #1c1c1c; }
.size.on { background: #1c1c1c; border-color: #1c1c1c; color: #f2f2ee; font-weight: 500; }
.size:disabled { color: #a8a8a2; border-color: #d8d8d2; text-decoration: line-through; cursor: not-allowed; }
.fit { margin: 12px 0 0; font-size: 12px; color: #5a5a55; max-width: 44ch; }
.error { margin: 10px 0 0; font-size: 13px; color: #b3261e; }
.buy, .fav { display: block; width: 100%; min-height: 52px; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; transition: background 0.2s, color 0.2s; }
.buy { margin-top: 24px; border: 0; background: #1c1c1c; color: #f2f2ee; font-weight: 500; }
.buy:hover { background: #2d4bff; color: #fff; }
.fav { margin-top: 10px; min-height: 46px; border: 1px solid #1c1c1c; background: none; color: #1c1c1c; font-size: 14px; }
.fav:hover { background: #1c1c1c; color: #f2f2ee; }
.perks { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 8px; font-size: 12px; color: #2b2b2b; }
.perks li::before { content: ''; display: inline-block; width: 6px; height: 6px; margin-right: 10px; border-radius: 50%; background: #2d4bff; }

/* Acordeón */
.accordion { margin-top: clamp(40px, 6vw, 64px); border-top: 1px solid #c9c9c3; }
details { border-bottom: 1px solid #c9c9c3; }
summary { display: flex; justify-content: space-between; align-items: center; padding: 18px 0; font-size: 15px; font-weight: 500; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; font-size: 20px; font-weight: 400; }
details[open] summary::after { content: '−'; }
details ul { margin: 0; padding: 0 0 18px 18px; display: grid; gap: 6px; font-size: 14px; color: #2b2b2b; }

/* Relacionados */
.related { margin-top: clamp(40px, 6vw, 72px); }
.head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 16px; }
h2 { margin: 0; font-size: 18px; font-weight: 500; }
.all { font-size: 13px; color: #2d4bff; text-decoration: none; }
.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

:is(.thumb, .dot, .size, .buy, .fav, summary, .guide, .all, .crumbs a):focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }

@media (max-width: 860px) {
  .layout { grid-template-columns: 1fr; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .shape, .buy, .fav { transition: none; }
}
</style>