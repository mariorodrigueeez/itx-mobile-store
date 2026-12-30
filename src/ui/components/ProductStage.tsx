import type { ProductSummary } from '@/domain/product/product'
import { ProductImage } from './ProductImage'

/** Foto grande del detalle. La animación desde la tarjeta del listado termina aquí. */
export function ProductStage({ product }: { product: ProductSummary }) {
  const { brand, model, imageUrl } = product

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div
        style={{ viewTransitionName: 'product' }}
        className="grid place-items-center bg-white py-8 md:h-[clamp(16rem,calc(100dvh-13rem),32rem)] md:grid-rows-1 md:py-0"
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
