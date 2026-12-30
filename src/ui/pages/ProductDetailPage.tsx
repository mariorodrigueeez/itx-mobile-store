import { Link, useLocation, useParams } from 'react-router'
import type { ProductSummary } from '@/domain/product/product'
import { ProductDetailSkeleton } from '@/ui/components/ProductDetailSkeleton'
import { ProductDetailView } from '@/ui/components/ProductDetailView'
import { ResourceBoundary } from '@/ui/components/ResourceBoundary'
import { Icon } from '@/ui/components/Icon'
import { useServices } from '@/ui/context/services-context'
import { useResource } from '@/ui/hooks/useResource'
import { readProductLinkState } from '@/ui/product-link-state'

export function ProductDetailPage() {
  const { productId = '' } = useParams()
  const location = useLocation()
  const { listSearch = '', preview } = readProductLinkState(location.state)

  return (
    <div className="mx-auto max-w-7xl px-4 pt-2 max-md:pb-24 sm:px-6">
      <Link
        to={{ pathname: '/', search: listSearch }}
        viewTransition
        className="mb-1 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
      >
        <Icon name="arrowLeft" />
        Volver al listado
      </Link>
      <ProductResource key={productId} productId={productId} preview={preview} />
    </div>
  )
}

interface ProductResourceProps {
  productId: string
  preview?: ProductSummary
}

function ProductResource({ productId, preview }: ProductResourceProps) {
  const { productService } = useServices()
  const { promise, reload } = useResource(() => productService.getProduct(productId))

  return (
    <ResourceBoundary
      fallback={<ProductDetailSkeleton preview={preview} />}
      errorTitle="No se ha podido cargar el producto"
      errorDescription="Puede que no exista o que el servicio no responda. Vuelve a intentarlo o regresa al listado."
      onRetry={reload}
    >
      <ProductDetailView productPromise={promise} />
    </ResourceBoundary>
  )
}
