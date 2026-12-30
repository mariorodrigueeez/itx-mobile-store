import type { CartCountStore } from '@/domain/cart/cart-count-store'

const KEY = 'mobile-store:cart-count'

export function createStorageCartCountStore(storage: Storage): CartCountStore {
  const listeners = new Set<() => void>()
  // Copia en memoria: el contador funciona aunque el storage esté bloqueado o lleno.
  let current = read()

  function read(): number {
    try {
      const count = Number(storage.getItem(KEY))
      return Number.isInteger(count) && count > 0 ? count : 0
    } catch {
      return 0
    }
  }

  function update(count: number) {
    current = count
    listeners.forEach((listener) => listener())
  }

  // El navegador emite `storage` solo en las demás pestañas (`key` es null al vaciarlo).
  function handleStorage({ key }: StorageEvent) {
    if (key === KEY || key === null) update(read())
  }

  return {
    get: () => current,
    set: (count) => {
      try {
        storage.setItem(KEY, String(count))
      } catch {
        // Se conserva la copia en memoria.
      }
      update(count)
    },
    subscribe: (listener) => {
      if (listeners.size === 0) window.addEventListener('storage', handleStorage)
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) window.removeEventListener('storage', handleStorage)
      }
    },
  }
}
