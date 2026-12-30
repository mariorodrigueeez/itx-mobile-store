import { use } from 'react'
import type { ProductDetail } from '@/domain/product/product'
import { ProductActions } from './ProductActions'
import { ProductDescription } from './ProductDescription'
import { ProductDetailLayout } from './ProductDetailLayout'
import { ProductStage } from './ProductStage'

export function ProductDetailView({ productPromise }: { productPromise: Promise<ProductDetail> }) {
  const product = use(productPromise)

  return (
    <>
      <title>{`${product.brand} ${product.model} | Mobile Store`}</title>
      <ProductDetailLayout image={<ProductStage product={product} />}>
        <ProductDescription product={product} />
        <ProductActions product={product} />
      </ProductDetailLayout>
    </>
  )
}
