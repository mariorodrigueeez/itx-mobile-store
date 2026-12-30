import { ProductDetailLayout } from './ProductDetailLayout'
import { Skeleton } from './Skeleton'

const SPEC_ROWS = Array.from({ length: 12 }, (_, index) => index)

export function ProductDetailSkeleton() {
  return (
    <div role="status" className="animate-appear">
      <span className="sr-only">Cargando producto…</span>
      <div aria-hidden>
        <ProductDetailLayout image={<Skeleton className="h-64 w-48 md:h-80 md:w-60" />}>
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="mt-3 h-8 w-24" />
          <div className="mt-8 border-t border-line">
            {SPEC_ROWS.map((row) => (
              <div key={row} className="grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
          <Skeleton className="mt-8 h-11 w-40" />
          <Skeleton className="mt-6 h-11 w-40" />
          <Skeleton className="mt-6 h-12 w-full" />
        </ProductDetailLayout>
      </div>
    </div>
  )
}
