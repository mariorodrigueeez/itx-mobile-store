import type { ProductSummary } from '@/domain/product/product'

export function ProductHeading({ product }: { product: ProductSummary }) {
  return (
    <h1
      id="product-name"
      className="font-display text-4xl leading-none font-extrabold text-balance sm:text-5xl"
    >
      {product.brand} {product.model}
    </h1>
  )
}
