import type { ProductSummary } from '@/domain/product/product'
import { formatPrice } from '@/ui/format'

export function ProductHeading({ product }: { product: ProductSummary }) {
  const { brand, model, price } = product

  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h1
        id="product-name"
        className="font-display text-4xl leading-none font-extrabold text-balance sm:text-5xl"
      >
        {brand} {model}
      </h1>
      <p className={price === null ? 'text-lg text-muted' : 'font-display text-4xl leading-none font-bold'}>
        <span className="sr-only">Precio: </span>
        {formatPrice(price)}
      </p>
    </div>
  )
}
