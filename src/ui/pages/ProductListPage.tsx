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
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Productos</h1>
        <SearchBar value={query} onChange={setQuery} />
      </div>
      <ResourceBoundary
        fallback={<ProductGridSkeleton />}
        errorTitle="No se han podido cargar los productos"
        errorDescription="Comprueba tu conexión y vuelve a intentarlo."
        onRetry={reload}
      >
        <ProductList productsPromise={promise} query={query} />
      </ResourceBoundary>
    </>
  )
}
