import type { CartItem } from '@/domain/cart/cart'
import type { CartCountStore } from '@/domain/cart/cart-count-store'
import type { CartRepository } from '@/domain/cart/cart-repository'

export interface CartService {
  getCount: () => number
  onCountChange: (listener: () => void) => () => void
  /** Añade el producto y guarda el nuevo contador. */
  addItem: (item: CartItem) => Promise<void>
}

export const createCartService = (
  repository: CartRepository,
  countStore: CartCountStore,
): CartService => ({
  getCount: () => countStore.get(),
  onCountChange: (listener) => countStore.subscribe(listener),
  addItem: async (item) => {
    countStore.set(await repository.add(item))
  },
})
