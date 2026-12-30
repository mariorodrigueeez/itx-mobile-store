import { useState } from 'react'
import type { CartItem } from '@/domain/cart/cart'
import { useServices } from '@/ui/context/services-context'

type Status = 'idle' | 'pending' | 'error'

export function useAddToCart() {
  const { cartService } = useServices()
  const [status, setStatus] = useState<Status>('idle')

  /** Indica si se ha podido añadir. */
  const addToCart = async (item: CartItem): Promise<boolean> => {
    setStatus('pending')
    try {
      await cartService.addItem(item)
      setStatus('idle')
      return true
    } catch {
      setStatus('error')
      return false
    }
  }

  return { status, addToCart, resetStatus: () => setStatus('idle') }
}
