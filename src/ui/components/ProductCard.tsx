import { Link } from 'react-router'
import type { ProductSummary } from '@/domain/product/product'
import { formatPrice } from '@/ui/format'
import { ProductImage } from './ProductImage'

interface ProductCardProps {
  product: ProductSummary
  /** Parámetros de búsqueda actuales, para restaurarlos al volver del detalle. */
  listSearch: string
  /** Carga la imagen de inmediato (elementos visibles al abrir la página). */
  eager: boolean
}

export function ProductCard({ product, listSearch, eager }: ProductCardProps) {
  const { id, brand, model, price, imageUrl } = product

  return (
    <Link
      to={`/product/${id}`}
      state={{ listSearch }}
      className="group flex h-full flex-col gap-5 p-4 transition-colors hover:bg-surface focus-visible:-outline-offset-2 sm:p-6"
    >
      <ProductImage
        src={imageUrl}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        className="mx-auto h-44 w-auto mix-blend-multiply sm:h-53"
      />
      <div className="mt-auto">
        <p className="text-sm text-muted">{brand}</p>
        <h2 className="font-semibold text-balance group-hover:underline">{model}</h2>
        <p className={`mt-2 tabular-nums ${price === null ? 'text-sm/6 text-muted' : ''}`}>
          {formatPrice(price)}
        </p>
      </div>
    </Link>
  )
}
