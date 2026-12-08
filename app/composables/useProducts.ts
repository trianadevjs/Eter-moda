// app/composables/useProducts.ts
export type GarmentKind = 'tee' | 'pants' | 'jacket' | 'hoodie'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  slug: string
  name: string
  category: string
  material: string
  price: number
  kind: GarmentKind
  bg: string
  colors: ProductColor[]
  tag?: string
  sizes: string[]
  soldOut: string[]
  fitNote?: string
  details: string[]
  care: string[]
  shipping: string[]
}

const letterSizes = ['XS', 'S', 'M', 'L', 'XL']
const waistSizes = ['28', '30', '32', '34', '36']

const shipping = [
  'Envío gratis desde $1,500 MXN.',
  'Cambios y devoluciones en 30 días.',
  'Reparación gratis durante 2 años.',
]

const products: Product[] = [
  {
    slug: 'camiseta-oversize',
    name: 'Camiseta oversize',
    category: 'Camisetas',
    material: 'Algodón de 380 g lavado en piedra',
    price: 690,
    kind: 'tee',
    bg: '#d8d8d2',
    tag: 'Lote 04 · 200 pzas',
    colors: [
      { name: 'Carbón', hex: '#2b2b2b' },
      { name: 'Gris', hex: '#cfcfc9' },
      { name: 'Oliva', hex: '#6b6f4e' },
      { name: 'Arena', hex: '#cdbfa3' },
    ],
    sizes: letterSizes,
    soldOut: ['XL'],
    fitNote: 'Corte oversize. Si prefieres un ajuste regular, elige una talla menos.',
    details: [
      'Corte oversize con hombro caído y largo medio.',
      'Cuello reforzado con cinta interior.',
      'Costuras dobles en hombros y dobladillo.',
    ],
    care: ['100% algodón.', 'Lava en agua fría del revés.', 'No uses secadora.'],
    shipping,
  },
  {
    slug: 'pantalon-cargo',
    name: 'Pantalón cargo',
    category: 'Pantalones',
    material: 'Sarga resistente',
    price: 1190,
    kind: 'pants',
    bg: '#cfd3c2',
    colors: [
      { name: 'Oliva', hex: '#6b6f4e' },
      { name: 'Carbón', hex: '#2b2b2b' },
      { name: 'Arena', hex: '#cdbfa3' },
    ],
    sizes: waistSizes,
    soldOut: [],
    fitNote: 'Tiro alto y pierna recta. Tallas por cintura en pulgadas.',
    details: [
      'Seis bolsillos con refuerzo en las esquinas.',
      'Cintura con cordón interior ajustable.',
      'Botamanga con ajuste de broche.',
    ],
    care: ['98% algodón, 2% elastano.', 'Lava en agua fría.', 'Plancha a temperatura media.'],
    shipping,
  },
  {
    slug: 'chamarra-denim',
    name: 'Chamarra denim lavada',
    category: 'Chaquetas',
    material: 'Denim de 12 oz',
    price: 1890,
    kind: 'jacket',
    bg: '#dde3e8',
    tag: 'Nuevo',
    colors: [
      { name: 'Denim lavado', hex: '#7c92a8' },
      { name: 'Carbón', hex: '#2b2b2b' },
    ],
    sizes: letterSizes,
    soldOut: ['XS'],
    details: [
      'Lavado en piedra, cada pieza varía un poco.',
      'Botones metálicos remachados.',
      'Dos bolsillos de pecho y dos laterales.',
    ],
    care: ['100% algodón.', 'Lava del revés, por separado.', 'No uses blanqueador.'],
    shipping,
  },
  {
    slug: 'sudadera-boxy',
    name: 'Sudadera boxy',
    category: 'Sudaderas',
    material: 'Felpa de 420 g',
    price: 990,
    kind: 'hoodie',
    bg: '#e0d8c6',
    colors: [
      { name: 'Arena', hex: '#cdbfa3' },
      { name: 'Carbón', hex: '#2b2b2b' },
      { name: 'Oliva', hex: '#6b6f4e' },
    ],
    sizes: letterSizes,
    soldOut: [],
    fitNote: 'Corte corto y ancho. Para más largo, elige una talla más.',
    details: [
      'Capucha doble con cordón plano.',
      'Bolsillo canguro amplio.',
      'Puños y cintura en canalé grueso.',
    ],
    care: ['80% algodón, 20% poliéster.', 'Lava en agua fría.', 'Seca en plano.'],
    shipping,
  },
  {
    slug: 'pantalon-sastre',
    name: 'Pantalón sastre',
    category: 'Pantalones',
    material: 'Lana fría',
    price: 1450,
    kind: 'pants',
    bg: '#d4d4ce',
    colors: [
      { name: 'Carbón', hex: '#2b2b2b' },
      { name: 'Gris', hex: '#8a8a85' },
    ],
    sizes: waistSizes,
    soldOut: ['36'],
    details: [
      'Pinzas dobles y pierna ancha.',
      'Forro parcial en la rodilla.',
      'Cierre con gancho y botón.',
    ],
    care: ['100% lana.', 'Limpieza en seco.', 'Cuelga después de usar.'],
    shipping,
  },
]

export const useProducts = () => {
  const getBySlug = (slug: string) => products.find((p) => p.slug === slug)
  const formatMoney = (n: number) => `$${n.toLocaleString('es-MX')} MXN`
  return { products, getBySlug, formatMoney }
}