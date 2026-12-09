<script setup lang="ts">
useHead({ title: 'Términos y condiciones | Eter Moda' })

const updatedAt = '9 de diciembre de 2026'
const contactEmail = 'etermoda@gmail.com'

type Section = {
  id: string
  title: string
  paragraphs?: string[]
  list?: string[]
  after?: string
}

const sections: Section[] = [
  {
    id: 'aceptacion',
    title: 'Aceptación de los términos',
    paragraphs: [
      'Al navegar por este sitio o hacer una compra en Eter Moda aceptas estos términos y condiciones. Si no estás de acuerdo con alguno de ellos, te pedimos que no uses el sitio.',
      'Para comprar debes ser mayor de edad o contar con la autorización de tu madre, padre o tutor.',
    ],
  },
  {
    id: 'uso-del-sitio',
    title: 'Uso del sitio',
    paragraphs: ['Te comprometes a usar el sitio de forma lícita y a no:'],
    list: [
      'Intentar acceder sin autorización a nuestros sistemas o a cuentas de otras personas.',
      'Copiar, revender o explotar con fines comerciales el contenido del sitio.',
      'Proporcionar información falsa al registrarte o al hacer un pedido.',
    ],
  },
  {
    id: 'productos-y-precios',
    title: 'Productos y precios',
    paragraphs: [
      'Mostramos nuestras prendas con la mayor fidelidad posible, pero los colores pueden variar ligeramente según la pantalla de tu dispositivo.',
      'Los precios están expresados en pesos mexicanos (MXN) e incluyen IVA, salvo que se indique lo contrario. Nos reservamos el derecho de modificar precios y disponibilidad sin previo aviso; el precio aplicable es el que veas al confirmar tu pedido.',
    ],
  },
  {
    id: 'pedidos-y-pagos',
    title: 'Pedidos y pagos',
    paragraphs: [
      'Tu pedido se considera confirmado cuando recibes un correo con el resumen de tu compra. Podemos cancelar un pedido si el producto se agotó o si detectamos un error evidente en el precio; en ese caso te reembolsaremos el total pagado.',
      'Los pagos se procesan a través de proveedores externos seguros. Eter Moda no almacena los datos completos de tu tarjeta.',
    ],
  },
  {
    id: 'envios',
    title: 'Envíos',
    paragraphs: [
      'Enviamos a toda la República Mexicana. Los tiempos y costos de envío se muestran antes de pagar y dependen de tu código postal.',
      'Una vez que tu pedido sale de nuestro almacén, recibirás un número de guía para darle seguimiento. Si capturas una dirección incorrecta, el costo de un reenvío corre por tu cuenta.',
    ],
  },
  {
    id: 'cambios-y-devoluciones',
    title: 'Cambios y devoluciones',
    paragraphs: [
      'Tienes 15 días naturales a partir de que recibes tu pedido para solicitar un cambio de talla o una devolución. Para que sea procedente, la prenda debe:',
    ],
    list: [
      'Estar sin uso, sin lavar y con sus etiquetas originales.',
      'Venir en su empaque, junto con tu comprobante de compra.',
    ],
    after:
      'Si la prenda llegó dañada o con defecto de fabricación, escríbenos dentro de las 48 horas siguientes a la entrega y nosotros cubrimos el envío del cambio. Los reembolsos se hacen al mismo método de pago que usaste.',
  },
  {
    id: 'propiedad-intelectual',
    title: 'Propiedad intelectual',
    paragraphs: [
      'El nombre Eter Moda, el logotipo, las fotografías, los diseños y los textos del sitio nos pertenecen o los usamos con licencia. No puedes reproducirlos ni utilizarlos sin nuestro permiso previo y por escrito.',
    ],
  },
  {
    id: 'privacidad',
    title: 'Privacidad y datos personales',
    paragraphs: [
      'Usamos tus datos únicamente para procesar pedidos, enviarte tus compras y atender tus solicitudes. No los vendemos a terceros. Puedes pedir en cualquier momento acceder a tus datos, corregirlos o eliminarlos escribiéndonos al correo de contacto.',
      'El detalle completo está en nuestro aviso de privacidad.',
    ],
  },
  {
    id: 'responsabilidad',
    title: 'Limitación de responsabilidad',
    paragraphs: [
      'Hacemos lo posible por mantener el sitio disponible y sin errores, pero no garantizamos que funcione sin interrupciones. Eter Moda no será responsable por daños derivados de fallas del sitio, de servicios de terceros (paqueterías, pasarelas de pago) o de causas fuera de nuestro control.',
    ],
  },
  {
    id: 'modificaciones',
    title: 'Cambios a estos términos',
    paragraphs: [
      'Podemos actualizar estos términos cuando sea necesario. La versión vigente siempre estará en esta página, con su fecha de actualización. Si sigues usando el sitio después de un cambio, entendemos que lo aceptas.',
    ],
  },
  {
    id: 'ley-aplicable',
    title: 'Ley aplicable y jurisdicción',
    paragraphs: [
      'Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se someten a los tribunales competentes del estado de Durango, sin perjuicio de tus derechos como consumidor ante la Procuraduría Federal del Consumidor (PROFECO).',
    ],
  },
  {
    id: 'contacto',
    title: 'Contacto',
    paragraphs: ['¿Tienes dudas sobre estos términos o sobre un pedido? Escríbenos y te respondemos en un máximo de dos días hábiles.'],
  },
]

// Resalta en el índice la sección que se está leyendo
const activeId = ref(sections[0]!.id)

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length) activeId.value = visible[0]!.target.id
    },
    { rootMargin: '-20% 0px -70% 0px' },
  )
  sections.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  })
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <main class="terms">
    <header class="terms__head">
      <h1>Términos y condiciones</h1>
      <p>
        Lo que necesitas saber antes de comprar en Eter Moda: cómo funcionan los pedidos,
        los envíos y los cambios.
      </p>
      <p class="terms__date">Última actualización: {{ updatedAt }}</p>
    </header>

    <div class="terms__layout">
      <nav class="terms__index" aria-label="Contenido de esta página">
        <p class="terms__index-title">En esta página</p>
        <ol>
          <li v-for="s in sections" :key="s.id">
            <NuxtLink
              :to="{ hash: `#${s.id}` }"
              :class="{ 'is-active': activeId === s.id }"
              :aria-current="activeId === s.id ? 'true' : undefined"
            >
              {{ s.title }}
            </NuxtLink>
          </li>
        </ol>
      </nav>

      <article class="terms__body">
        <section v-for="(s, i) in sections" :id="s.id" :key="s.id" class="clause">
          <h2>
            <span class="clause__n">{{ i + 1 }}.</span>
            {{ s.title }}
          </h2>
          <p v-for="(p, j) in s.paragraphs" :key="j">{{ p }}</p>
          <ul v-if="s.list">
            <li v-for="(item, k) in s.list" :key="k">{{ item }}</li>
          </ul>
          <p v-if="s.after">{{ s.after }}</p>

          <p v-if="s.id === 'contacto'">
            <a :href="`mailto:${contactEmail}`" class="terms__mail">{{ contactEmail }}</a>
          </p>
        </section>

        <p class="terms__back">
          <NuxtLink to="/">Volver a la tienda</NuxtLink>
        </p>
      </article>
    </div>
  </main>
</template>

<style scoped>
.terms {
  --ink: #1b1b1a;
  --muted: #6b6a66;
  --line: #e4e2dc;
  --accent: #1b1b1a;

  max-width: 72rem;
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 4vw, 2.5rem);
  color: var(--ink);
  font-family: inherit;
}

/* Encabezado */
.terms__head {
  max-width: 40rem;
  margin-bottom: clamp(2.5rem, 6vw, 4.5rem);
}
.terms__head h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.25rem, 6vw, 3.75rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.terms__head p {
  margin: 0 0 0.75rem;
  font-size: 1.125rem;
  line-height: 1.55;
  color: var(--muted);
}
.terms__date {
  font-size: 0.9375rem !important;
}

/* Layout */
.terms__layout {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}

/* Índice */
.terms__index {
  position: sticky;
  top: 2rem;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}
.terms__index-title {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
}
.terms__index ol {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid var(--line);
}
.terms__index a {
  display: block;
  margin-left: -1px;
  padding: 0.4rem 0 0.4rem 1rem;
  border-left: 2px solid transparent;
  font-size: 0.9375rem;
  line-height: 1.35;
  color: var(--muted);
  text-decoration: none;
}
.terms__index a:hover {
  color: var(--ink);
}
.terms__index a.is-active {
  border-left-color: var(--accent);
  color: var(--ink);
  font-weight: 500;
}

/* Cláusulas */
.terms__body {
  max-width: 42rem;
}
.clause {
  padding-bottom: 2.25rem;
  margin-bottom: 2.25rem;
  border-bottom: 1px solid var(--line);
  scroll-margin-top: 2rem;
}
.clause h2 {
  display: flex;
  gap: 0.6rem;
  margin: 0 0 1rem;
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}
.clause__n {
  color: var(--muted);
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}
.clause p,
.clause li {
  font-size: 1.0625rem;
  line-height: 1.7;
}
.clause p {
  margin: 0 0 1rem;
}
.clause ul {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
}
.clause li {
  margin-bottom: 0.4rem;
  padding-left: 0.25rem;
}
.clause li::marker {
  color: var(--muted);
}

.terms__mail {
  color: var(--ink);
  font-weight: 500;
  text-underline-offset: 3px;
}

.terms__back {
  margin: 0;
}
.terms__back a {
  color: var(--ink);
  font-weight: 500;
  text-underline-offset: 3px;
}

/* Foco visible */
.terms a:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
  border-radius: 2px;
}

/* Móvil: el índice pasa arriba y deja de ser fijo */
@media (max-width: 52rem) {
  .terms__layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .terms__index {
    position: static;
    max-height: none;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--line);
  }
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
</style>