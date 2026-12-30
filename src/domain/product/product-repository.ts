import type { ProductDetail, ProductSummary } from './product'

export interface ProductRepository {
  getAll(): Promise<ProductSummary[]>
  getById(id: string): Promise<ProductDetail>
}
