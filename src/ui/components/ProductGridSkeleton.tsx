import { ProductGrid } from './ProductGrid'
import { Skeleton } from './Skeleton'

const PLACEHOLDERS = Array.from({ length: 8 }, (_, index) => index)

export function ProductGridSkeleton() {
  return (
    <div role="status" className="animate-appear">
      <span className="sr-only">Cargando productos…</span>
      <div aria-hidden>
        <Skeleton className="mb-4 h-5 w-28" />
        <ProductGrid>
          {PLACEHOLDERS.map((index) => (
            <li key={index} className="p-4 sm:p-6">
              <Skeleton className="mx-auto h-44 w-32 sm:h-53 sm:w-40" />
              <Skeleton className="mt-5 h-4 w-12" />
              <Skeleton className="mt-2 h-5 w-3/4" />
              <Skeleton className="mt-3 h-5 w-14" />
            </li>
          ))}
        </ProductGrid>
      </div>
    </div>
  )
}
