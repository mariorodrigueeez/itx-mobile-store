import type { CartItem } from '@/domain/cart/cart'
import type { CartCountStore } from '@/domain/cart/cart-count-store'
import type { CartRepository } from '@/domain/cart/cart-repository'

export interface CartService {
  getCount: () => number
  /** Añade el producto, persiste el nuevo contador y lo devuelve. */
  addItem: (item: CartItem) => Promise<number>
}

export const createCartService = (
  repository: CartRepository,
  countStore: CartCountStore,
): CartService => ({
  getCount: () => countStore.get(),
  addItem: async (item) => {
    const count = await repository.add(item)
    countStore.set(count)
    return count
  },
})
