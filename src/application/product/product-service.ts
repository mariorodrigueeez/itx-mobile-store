import type { ProductDetail, ProductSummary } from '@/domain/product/product'
import type { ProductRepository } from '@/domain/product/product-repository'

export interface ProductService {
  getProducts: () => Promise<ProductSummary[]>
  getProduct: (id: string) => Promise<ProductDetail>
}

export const createProductService = (repository: ProductRepository): ProductService => ({
  getProducts: () => repository.getAll(),
  getProduct: (id) => repository.getById(id),
})
