import { Link, useLocation, useParams } from 'react-router'
import { ProductDetailSkeleton } from '@/ui/components/ProductDetailSkeleton'
import { ProductDetailView } from '@/ui/components/ProductDetailView'
import { ResourceBoundary } from '@/ui/components/ResourceBoundary'
import { useServices } from '@/ui/context/services-context'
import { useResource } from '@/ui/hooks/useResource'

export function ProductDetailPage() {
  const { productId = '' } = useParams()
  const location = useLocation()
  const listSearch = (location.state as { listSearch?: string } | null)?.listSearch ?? ''

  return (
    <>
      <Link
        to={{ pathname: '/', search: listSearch }}
        className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
      >
        <span aria-hidden>←</span> Volver al listado
      </Link>
      <ProductResource key={productId} productId={productId} />
    </>
  )
}

function ProductResource({ productId }: { productId: string }) {
  const { productService } = useServices()
  const { promise, reload } = useResource(() => productService.getProduct(productId))

  return (
    <ResourceBoundary
      fallback={<ProductDetailSkeleton />}
      errorTitle="No se ha podido cargar el producto"
      errorDescription="Puede que no exista o que el servicio no responda. Vuelve a intentarlo o regresa al listado."
      onRetry={reload}
    >
      <ProductDetailView productPromise={promise} />
    </ResourceBoundary>
  )
}
