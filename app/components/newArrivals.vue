<script setup lang="ts">
// components/NewArrivals.vue
type Kind = 'tee' | 'pants' | 'jacket' | 'hoodie'

interface Product {
  id: number
  name: string
  material: string
  price: number
  kind: Kind
  bg: string
  color: string
  tag?: string
  swatches: string[]
  to: string
}

withDefaults(defineProps<{ title?: string }>(), { title: 'Lo más nuevo' })

const cartCount = useState<number>('cart-count', () => 0)
const addedId = ref<number | null>(null)

const products: Product[] = [
  { id: 1, name: 'Camiseta oversize', material: 'Algodón 380 g', price: 690, kind: 'tee', bg: '#d8d8d2', color: '#2b2b2b', tag: 'Lote 04', swatches: ['#2b2b2b', '#cfcfc9', '#6b6f4e'], to: '/producto/camiseta-oversize' },
  { id: 2, name: 'Pantalón cargo', material: 'Sarga resistente', price: 1190, kind: 'pants', bg: '#cfd3c2', color: '#6b6f4e', swatches: ['#6b6f4e', '#2b2b2b', '#cdbfa3'], to: '/producto/pantalon-cargo' },
  { id: 3, name: 'Chamarra denim lavada', material: 'Denim 12 oz', price: 1890, kind: 'jacket', bg: '#dde3e8', color: '#7c92a8', tag: 'Nuevo', swatches: ['#7c92a8', '#2b2b2b'], to: '/producto/chamarra-denim' },
  { id: 4, name: 'Sudadera boxy', material: 'Felpa 420 g', price: 990, kind: 'hoodie', bg: '#e0d8c6', color: '#cdbfa3', swatches: ['#cdbfa3', '#2b2b2b', '#6b6f4e'], to: '/producto/sudadera-boxy' },
]

const money = (n: number) => `$${n.toLocaleString('es-MX')} MXN`

function addToCart(p: Product) {
  cartCount.value++
  addedId.value = p.id
  setTimeout(() => { if (addedId.value === p.id) addedId.value = null }, 1200)
}
</script>

<template>
  <section class="new" aria-labelledby="new-title">
    <div class="head">
      <h2 id="new-title">{{ title }}</h2>
      <NuxtLink to="/coleccion" class="all">Ver todo</NuxtLink>
    </div>

    <ul class="grid">
      <li v-for="p in products" :key="p.id" class="card">
        <NuxtLink :to="p.to" class="shot" :style="{ background: p.bg }" :aria-label="p.name">
          <span v-if="p.tag" class="tag" :class="{ dark: p.tag === 'Nuevo' }">{{ p.tag }}</span>

          <!-- Silueta decorativa: reemplázala por <NuxtImg> cuando tengas fotos -->
          <svg viewBox="-60 -70 120 140" aria-hidden="true">
            <g :fill="p.color">
              <path v-if="p.kind === 'tee'" d="M-34-50L-12-58h24L34-50L52-16L34-8L28-22V50H-28V-22L-34-8L-52-16Z" />
              <path v-else-if="p.kind === 'pants'" d="M-26-60H26L34 60H8L0-10L-8 60H-34Z" />
              <path v-else-if="p.kind === 'jacket'" d="M-36-55L-14-62h28L36-55L58-12L40-2L34-20V48H-34V-20L-40-2L-58-12Z" />
              <path v-else d="M-34-50L-12-58h24L34-50L52-16L34-8L28-22V50H-28V-22L-34-8L-52-16Z" />
            </g>
            <g v-if="p.kind === 'pants'" fill="#000" fill-opacity=".18">
              <rect x="-33" y="-6" width="14" height="22" /><rect x="19" y="-6" width="14" height="22" />
            </g>
            <g v-if="p.kind === 'jacket'" stroke="#000" stroke-opacity=".22" stroke-width="1.5" fill="#000" fill-opacity=".1">
              <line x1="0" y1="-62" x2="0" y2="48" /><rect x="-26" y="-20" width="18" height="18" /><rect x="8" y="-20" width="18" height="18" />
            </g>
            <g v-if="p.kind === 'hoodie'" fill="#000" fill-opacity=".14">
              <rect x="-18" y="14" width="36" height="20" />
            </g>
          </svg>
        </NuxtLink>

        <div class="info">
          <NuxtLink :to="p.to" class="name">{{ p.name }}</NuxtLink>
          <p class="material">{{ p.material }}</p>
          <p class="price">{{ money(p.price) }}</p>

          <div class="foot">
            <span class="swatches" aria-label="Colores disponibles">
              <i v-for="s in p.swatches" :key="s" :style="{ background: s }" />
            </span>
            <button type="button" class="add" @click="addToCart(p)">
              {{ addedId === p.id ? 'Agregado' : 'Agregar' }}
            </button>
          </div>
        </div>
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
.grid { list-style: none; margin-block: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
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
.add { padding: 8px 16px; border: 1px solid #1c1c1c; border-radius: 999px; background: none; color: #1c1c1c; font: inherit; font-size: 13px; cursor: pointer; transition: background 0.2s, color 0.2s; }
.add:hover { background: #1c1c1c; color: #f2f2ee; }
.shot:focus-visible, .name:focus-visible, .add:focus-visible, .all:focus-visible { outline: 2px solid #2d4bff; outline-offset: 2px; }

@media (max-width: 960px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (prefers-reduced-motion: reduce) { .shot svg, .add { transition: none; } .card:hover .shot svg { transform: none; } }
</style>