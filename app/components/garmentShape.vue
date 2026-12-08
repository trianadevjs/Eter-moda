<script setup lang="ts">
// app/components/garmentShape.vue
// Silueta decorativa. Cuando tengas fotos reales, reemplaza su uso por <NuxtImg> o <img>.
import type { GarmentKind } from '~/composables/useProducts'

defineProps<{
  kind: GarmentKind
  color: string
}>()
</script>

<template>
  <svg viewBox="-60 -70 120 140" aria-hidden="true">
    <g :fill="color">
      <path v-if="kind === 'tee'" d="M-34-50L-12-58h24L34-50L52-16L34-8L28-22V50H-28V-22L-34-8L-52-16Z" />
      <path v-else-if="kind === 'pants'" d="M-26-60H26L34 60H8L0-10L-8 60H-34Z" />
      <path v-else-if="kind === 'jacket'" d="M-36-55L-14-62h28L36-55L58-12L40-2L34-20V48H-34V-20L-40-2L-58-12Z" />
      <path v-else d="M-34-50L-12-58h24L34-50L52-16L34-8L28-22V50H-28V-22L-34-8L-52-16Z" />
    </g>
    <g v-if="kind === 'tee'" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2">
      <path d="M-12-58Q0-46 12-58" />
    </g>
    <g v-if="kind === 'pants'" fill="#000" fill-opacity=".18">
      <rect x="-33" y="-6" width="14" height="22" />
      <rect x="19" y="-6" width="14" height="22" />
    </g>
    <g v-if="kind === 'jacket'" stroke="#000" stroke-opacity=".22" stroke-width="1.5" fill="#000" fill-opacity=".1">
      <line x1="0" y1="-62" x2="0" y2="48" />
      <rect x="-26" y="-20" width="18" height="18" />
      <rect x="8" y="-20" width="18" height="18" />
    </g>
    <g v-if="kind === 'hoodie'" fill="#000" fill-opacity=".14">
      <rect x="-18" y="14" width="36" height="20" />
    </g>
  </svg>
</template>