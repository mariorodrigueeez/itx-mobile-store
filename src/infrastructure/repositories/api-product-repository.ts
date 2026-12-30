import type { ProductRepository } from '@/domain/product/product-repository'
import type { ExpiringCache } from '../cache/expiring-cache'
import type { HttpClient } from '../http/http-client'
import {
  type ProductDetailDto,
  type ProductSummaryDto,
  toProductDetail,
  toProductSummary,
} from './product-mapper'

export const createApiProductRepository = (
  http: HttpClient,
  cache: ExpiringCache,
): ProductRepository => ({
  getAll: () =>
    cache.remember('products', async () => {
      const products = await http.get<ProductSummaryDto[]>('/api/product')
      return products.map(toProductSummary)
    }),
  getById: (id) =>
    cache.remember(`product:${id}`, async () =>
      toProductDetail(await http.get<ProductDetailDto>(`/api/product/${encodeURIComponent(id)}`)),
    ),
})
