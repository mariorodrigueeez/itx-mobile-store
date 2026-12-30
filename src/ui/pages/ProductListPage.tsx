import { ProductGridSkeleton } from '@/ui/components/ProductGridSkeleton'
import { ProductList } from '@/ui/components/ProductList'
import { ResourceBoundary } from '@/ui/components/ResourceBoundary'
import { SearchBar } from '@/ui/components/SearchBar'
import { useServices } from '@/ui/context/services-context'
import { useResource } from '@/ui/hooks/useResource'
import { useSearchQuery } from '@/ui/hooks/useSearchQuery'

export function ProductListPage() {
  const { productService } = useServices()
  const { promise, reload } = useResource(productService.getProducts)
  const [query, setQuery] = useSearchQuery()

  return (
    <>
      <title>Productos | Mobile Store</title>
      <div className="on-primary bg-primary text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-10 gap-y-5 px-4 pt-4 pb-8 sm:px-6 sm:pt-8 sm:pb-10 short:pt-2 short:pb-5">
          <h1 className="font-display text-5xl leading-none font-extrabold text-balance sm:text-6xl short:text-4xl">
            Dispositivos móviles
          </h1>
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6">
        <ResourceBoundary
          fallback={<ProductGridSkeleton />}
          errorTitle="No se han podido cargar los productos"
          errorDescription="Comprueba tu conexión y vuelve a intentarlo."
          onRetry={reload}
        >
          <ProductList productsPromise={promise} query={query} />
        </ResourceBoundary>
      </div>
    </>
  )
}
