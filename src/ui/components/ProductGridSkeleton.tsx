import { ProductGrid } from './ProductGrid'
import { Skeleton } from './Skeleton'

const PLACEHOLDERS = Array.from({ length: 8 }, (_, index) => index)

export function ProductGridSkeleton() {
  return (
    <div role="status" className="animate-appear">
      <span className="sr-only">Cargando productos…</span>
      <div aria-hidden>
        <Skeleton className="mb-5 h-6 w-28" />
        <ProductGrid>
          {PLACEHOLDERS.map((index) => (
            <li key={index} className="rounded-xl border border-line bg-white p-2 sm:p-2.5">
              <Skeleton className="mx-auto my-3 h-40 w-28 sm:h-58 sm:w-40" />
              <div className="px-1.5 pt-3 pb-1.5 sm:px-2">
                <Skeleton className="h-5 w-12" />
                <Skeleton className="mt-2 h-6 w-4/5" />
                <Skeleton className="mt-4 h-7 w-16" />
              </div>
            </li>
          ))}
        </ProductGrid>
      </div>
    </div>
  )
}
