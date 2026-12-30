import type { ProductSummary } from '@/domain/product/product'
import { ProductImage } from './ProductImage'

/** El cromo ampliado: destino de la transición que empieza en la tarjeta del listado. */
export function ProductStage({ product }: { product: ProductSummary }) {
  const { brand, model, imageUrl } = product

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div
        style={{ viewTransitionName: 'product' }}
        className="grid place-items-center bg-white py-8 md:py-0 md:h-[min(32rem,calc(100dvh-13rem))]"
      >
        <ProductImage
          src={imageUrl}
          alt={`${brand} ${model}`}
          fetchPriority="high"
          className="h-72 w-auto md:h-[82%]"
        />
      </div>
    </div>
  )
}
