import { use } from 'react'
import type { ProductDetail } from '@/domain/product/product'
import { ProductActions } from './ProductActions'
import { ProductDescription } from './ProductDescription'
import { ProductDetailLayout } from './ProductDetailLayout'
import { ProductImage } from './ProductImage'

export function ProductDetailView({ productPromise }: { productPromise: Promise<ProductDetail> }) {
  const product = use(productPromise)
  const name = `${product.brand} ${product.model}`

  return (
    <>
      <title>{`${name} | Mobile Store`}</title>
      <ProductDetailLayout
        image={
          <ProductImage
            src={product.imageUrl}
            alt={name}
            fetchPriority="high"
            className="h-64 w-auto md:h-80"
          />
        }
      >
        <ProductDescription product={product} />
        <ProductActions product={product} />
      </ProductDetailLayout>
    </>
  )
}
