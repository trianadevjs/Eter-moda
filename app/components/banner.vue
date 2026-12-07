<script setup lang="ts">
// components/HeroBanner.vue
withDefaults(defineProps<{
  season?: string
  titleTop?: string
  titleBottom?: string
  description?: string
  ctaLabel?: string
  ctaTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}>(), {
  season: 'Otoño/Invierno 26',
  titleTop: 'Hecho',
  titleBottom: 'para durar.',
  description: 'Algodón pesado, lavado en piedra y cortes amplios. Pocas piezas, bien hechas.',
  ctaLabel: 'Ver colección',
  ctaTo: '/coleccion',
  secondaryLabel: 'Materiales',
  secondaryTo: '/materiales',
})
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="copy">
      <span class="tag">{{ season }}</span>

      <h1 id="hero-title">
        <span>{{ titleTop }}</span>
        <span>{{ titleBottom }}</span>
      </h1>

      <p class="desc">{{ description }}</p>

      <div class="buttons">
        <NuxtLink :to="ctaTo" class="btn primary">{{ ctaLabel }}</NuxtLink>
        <NuxtLink :to="secondaryTo" class="btn outline">{{ secondaryLabel }}</NuxtLink>
      </div>
    </div>

    <!-- Siluetas decorativas. Cuando tengas fotos reales, reemplaza este bloque por <NuxtImg> o <img> -->
    <div class="models" aria-hidden="true">
      <svg viewBox="0 0 300 320" preserveAspectRatio="xMidYMax meet">
        <!-- Modelo 1: camiseta oversize + cargo -->
        <circle cx="90" cy="64" r="18" fill="#b98a6a" />
        <path d="M45 92L75 84h30L135 92L155 129L132 139L124 122V204H56V122L48 139L25 129Z" fill="#2b2b2b" />
        <text x="90" y="154" text-anchor="middle" font-size="11" letter-spacing="2" fill="#cfcfc9">ETER</text>
        <path d="M56 204H124L136 300H102L90 234L78 300H44Z" fill="#6b6f4e" />
        <rect x="44" y="232" width="16" height="24" fill="#5a5e40" />
        <rect x="120" y="232" width="16" height="24" fill="#5a5e40" />
        <!-- Modelo 2: sudadera + jeans -->
        <circle cx="230" cy="76" r="17" fill="#9a6f52" />
        <path d="M188 102L216 94h28L272 102L290 146L268 154L260 138V206H200V138L192 154L170 146Z" fill="#cdbfa3" />
        <path d="M216 94Q230 114 244 94" fill="none" stroke="#b5a68a" stroke-width="3" />
        <rect x="212" y="172" width="36" height="20" fill="#b5a68a" />
        <path d="M200 206H260L268 300H238L230 244L222 300H192Z" fill="#7c92a8" />
      </svg>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: end;
  gap: 24px;
  min-height: 420px;
  padding: clamp(28px, 5vw, 64px) clamp(16px, 4vw, 48px) 0;
  background: #cfcfc9;
  color: #1c1c1c;
  overflow: hidden;
}
.copy { padding-bottom: clamp(28px, 5vw, 64px); }
.tag { display: inline-block; padding: 4px 16px; border: 1px solid #1c1c1c; border-radius: 999px; font-size: 12px; }
h1 { margin: 20px 0 16px; font-size: clamp(44px, 8vw, 96px); font-weight: 500; line-height: 1; letter-spacing: -0.03em; }
h1 span { display: block; }
.desc { margin: 0 0 28px; max-width: 40ch; font-size: 15px; line-height: 1.5; color: #2b2b2b; }
.buttons { display: flex; flex-wrap: wrap; gap: 12px; }
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 28px; border-radius: 999px; font-size: 14px; text-decoration: none; transition: background 0.2s, color 0.2s; }
.primary { background: #1c1c1c; color: #f2f2ee; font-weight: 500; }
.primary:hover { background: #2d4bff; color: #fff; }
.outline { border: 1px solid #1c1c1c; color: #1c1c1c; }
.outline:hover { background: #1c1c1c; color: #f2f2ee; }
.btn:focus-visible { outline: 2px solid #2d4bff; outline-offset: 3px; }
.models { align-self: end; }
.models svg { display: block; width: 100%; max-height: 440px; margin-left: auto; }

@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; min-height: 0; }
  .copy { padding-bottom: 0; }
  .models svg { max-height: 300px; margin: 0 auto; }
}
</style>