import type { ProductSummary } from '@/domain/product/product'
import { ProductDetailLayout } from './ProductDetailLayout'
import { ProductHeading } from './ProductHeading'
import { ProductStage } from './ProductStage'
import { Skeleton } from './Skeleton'

const SPECS = Array.from({ length: 11 }, (_, index) => index)

/** Si se llega desde el listado, muestra de inmediato la imagen, el nombre y el precio ya conocidos. */
export function ProductDetailSkeleton({ preview }: { preview?: ProductSummary }) {
  return (
    <ProductDetailLayout
      image={
        preview ? (
          <ProductStage product={preview} />
        ) : (
          <div aria-hidden className="animate-appear rounded-2xl border border-line bg-white">
            <div className="h-88 md:h-[clamp(16rem,calc(100dvh-13rem),32rem)]" />
          </div>
        )
      }
    >
      {preview && <ProductHeading product={preview} />}
      <div role="status" className="animate-appear">
        <span className="sr-only">Cargando producto…</span>
        <div aria-hidden>
          {!preview && <Skeleton className="h-10 w-3/4 sm:h-12" />}
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {SPECS.map((index) => (
              <div key={index}>
                <Skeleton className="h-4 w-20" />
                <Skeleton className="mt-1.5 h-5 w-4/5" />
              </div>
            ))}
          </div>
          <div className="mt-4 h-48 rounded-2xl bg-white" />
        </div>
      </div>
    </ProductDetailLayout>
  )
}
