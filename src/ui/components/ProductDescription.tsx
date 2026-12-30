import type { ProductDetail } from '@/domain/product/product'
import { formatWeight } from '@/ui/format'
import { ProductHeading } from './ProductHeading'

const getSpecs = (product: ProductDetail): [label: string, value: string | null][] => [
  ['Marca', product.brand],
  ['Modelo', product.model],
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
      <ProductHeading product={product} />
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
        {getSpecs(product).map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className={`leading-snug wrap-anywhere ${value ? 'font-semibold' : 'text-muted'}`}>
              {value ?? 'No disponible'}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
