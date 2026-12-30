import type { CartRepository } from '@/domain/cart/cart-repository'
import type { HttpClient } from '../http/http-client'

export const createApiCartRepository = (http: HttpClient): CartRepository => ({
  add: async ({ productId, colorCode, storageCode }) => {
    const { count } = await http.post<{ count: number }>('/api/cart', {
      id: productId,
      colorCode,
      storageCode,
    })
    return count
  },
})
