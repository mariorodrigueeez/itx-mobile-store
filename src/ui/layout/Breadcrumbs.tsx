import { Component, type ReactNode, Suspense, use } from 'react'
import { Link, useMatch } from 'react-router'
import type { ProductDetail } from '@/domain/product/product'
import { Skeleton } from '@/ui/components/Skeleton'
import { useServices } from '@/ui/context/services-context'
import { useResource } from '@/ui/hooks/useResource'

export function Breadcrumbs() {
  const isHome = useMatch('/') !== null
  const productId = useMatch('/product/:productId')?.params.productId

  return (
    <nav aria-label="Migas de pan" className="min-w-0 max-sm:order-last max-sm:w-full">
      <ol className="flex items-center gap-2">
        <li>
          <Link
            to="/"
            aria-current={isHome ? 'page' : undefined}
            className="flex min-h-11 items-center underline decoration-white/50 underline-offset-4 hover:decoration-white aria-[current]:no-underline"
          >
            Productos
          </Link>
        </li>
        {!isHome && (
          <li className="flex min-w-0 items-center gap-2">
            <span aria-hidden>
              /
            </span>
            <span aria-current="page" className="truncate font-semibold">
              {productId ? <ProductCrumb key={productId} productId={productId} /> : 'No encontrada'}
            </span>
          </li>
        )}
      </ol>
    </nav>
  )
}

/** Comparte petición y caché con la página de detalle: no genera tráfico adicional. */
function ProductCrumb({ productId }: { productId: string }) {
  const { productService } = useServices()
  const { promise } = useResource(() => productService.getProduct(productId))

  return (
    <CrumbErrorBoundary>
      <Suspense fallback={<Skeleton className="h-4 w-32 bg-white/30" />}>
        <ProductName productPromise={promise} />
      </Suspense>
    </CrumbErrorBoundary>
  )
}

function ProductName({ productPromise }: { productPromise: Promise<ProductDetail> }) {
  const { brand, model } = use(productPromise)
  return `${brand} ${model}`
}

/** El error ya lo explica la página: aquí basta con un nombre genérico. */
class CrumbErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? 'Detalle del producto' : this.props.children
  }
}
