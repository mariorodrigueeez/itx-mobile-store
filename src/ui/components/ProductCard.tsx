import { Link, useViewTransitionState } from 'react-router'
import type { ProductSummary } from '@/domain/product/product'
import { formatPrice } from '@/ui/format'
import type { ProductLinkState } from '@/ui/product-link-state'
import { ProductImage } from './ProductImage'

interface ProductCardProps {
  product: ProductSummary
  listSearch: string
  /** Carga la imagen de inmediato (elementos visibles al abrir la página). */
  eager: boolean
}

export function ProductCard({ product, listSearch, eager }: ProductCardProps) {
  const { id, brand, model, price, imageUrl } = product
  const href = `/product/${id}`
  const isTransitioning = useViewTransitionState(href)

  return (
    <Link
      to={href}
      state={{ listSearch, preview: product } satisfies ProductLinkState}
      viewTransition
      className="sticker flex h-full flex-col rounded-xl border border-line bg-white p-2 sm:p-2.5"
    >
      <span
        style={isTransitioning ? { viewTransitionName: 'product' } : undefined}
        className="grid place-items-center bg-white py-3"
      >
        <ProductImage
          src={imageUrl}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          className="h-40 w-auto sm:h-58"
        />
      </span>
      <span className="flex grow flex-col px-1.5 pt-3 pb-1.5 sm:px-2">
        <span className="font-medium">{brand}</span>
        <h2 className="font-display text-xl leading-tight font-extrabold text-balance sm:text-2xl">
          {model}
        </h2>
        <span
          className={`mt-auto pt-3 ${price === null ? 'text-base/8' : 'font-display text-2xl font-bold'}`}
        >
          {formatPrice(price)}
        </span>
      </span>
    </Link>
  )
}
