import { use } from 'react'
import { useLocation } from 'react-router'
import { filterProducts } from '@/domain/product/filter-products'
import type { ProductSummary } from '@/domain/product/product'
import { EmptySlot } from './EmptySlot'
import { ProductCard } from './ProductCard'
import { ProductGrid } from './ProductGrid'

const EAGER_IMAGES = 4

interface ProductListProps {
  productsPromise: Promise<ProductSummary[]>
  query: string
}

export function ProductList({ productsPromise, query }: ProductListProps) {
  const products = filterProducts(use(productsPromise), query)
  const { search } = useLocation()

  return (
    <>
      <p role="status" className="mb-5 font-medium text-muted">
        {products.length === 1 ? '1 producto' : `${products.length} productos`}
      </p>
      {products.length > 0 ? (
        <ProductGrid>
          {products.map((product, index) => (
            <li key={product.id}>
              <ProductCard product={product} listSearch={search} eager={index < EAGER_IMAGES} />
            </li>
          ))}
        </ProductGrid>
      ) : (
        <EmptySlot>
          <p className="font-display text-3xl font-extrabold text-balance wrap-anywhere">
            Ningún producto coincide con «{query.trim()}»
          </p>
          <p className="mt-2 text-lg text-muted">Revisa el texto o prueba con otra marca o modelo.</p>
        </EmptySlot>
      )}
    </>
  )
}
