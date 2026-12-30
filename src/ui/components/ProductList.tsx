import { use } from 'react'
import { useLocation } from 'react-router'
import { filterProducts } from '@/domain/product/filter-products'
import type { ProductSummary } from '@/domain/product/product'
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
      <p role="status" className="mb-4 text-sm text-muted">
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
        <p className="border-t border-line py-16 text-lg">
          Ningún producto coincide con «{query.trim()}». Prueba con otra marca o modelo.
        </p>
      )}
    </>
  )
}
