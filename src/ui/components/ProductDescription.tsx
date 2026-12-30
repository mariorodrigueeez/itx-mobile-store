import type { ProductDetail } from '@/domain/product/product'
import { formatPrice, formatWeight } from '@/ui/format'

const getSpecs = (product: ProductDetail): [label: string, value: string | null][] => [
  ['Marca', product.brand],
  ['Modelo', product.model],
  ['Precio', formatPrice(product.price)],
  ['CPU', product.cpu],
  ['RAM', product.ram],
  ['Sistema operativo', product.operatingSystem],
  ['Resolución de pantalla', product.screenResolution],
  ['Batería', product.battery],
  ['Cámara principal', product.primaryCamera],
  ['Cámara secundaria', product.secondaryCamera],
  ['Dimensiones', product.dimensions],
  ['Peso', formatWeight(product.weightInGrams)],
]

export function ProductDescription({ product }: { product: ProductDetail }) {
  return (
    <section aria-labelledby="product-name">
      <h1 id="product-name" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {product.brand} {product.model}
      </h1>
      <p className="mt-3 text-2xl tabular-nums">{formatPrice(product.price)}</p>

      <dl className="mt-8 border-t border-line text-sm">
        {getSpecs(product).map(([label, value]) => (
          <div key={label} className="grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-2.5">
            <dt className="text-muted">{label}</dt>
            <dd className={value ? 'wrap-anywhere' : 'text-muted'}>{value ?? 'No disponible'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
