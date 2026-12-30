import type { CartCountStore } from '@/domain/cart/cart-count-store'

const KEY = 'mobile-store:cart-count'

export const createStorageCartCountStore = (storage: Storage): CartCountStore => ({
  get: () => {
    try {
      const count = Number(storage.getItem(KEY))
      return Number.isInteger(count) && count > 0 ? count : 0
    } catch {
      return 0
    }
  },
  set: (count) => {
    try {
      storage.setItem(KEY, String(count))
    } catch {
      // Storage lleno o bloqueado: el contador se mantiene solo en memoria.
    }
  },
})
