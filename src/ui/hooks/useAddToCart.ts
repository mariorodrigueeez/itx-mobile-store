import { useState } from 'react'
import type { CartItem } from '@/domain/cart/cart'
import { useCart } from '@/ui/context/cart-context'

export type AddToCartStatus = 'idle' | 'pending' | 'success' | 'error'

export function useAddToCart() {
  const { addItem } = useCart()
  const [status, setStatus] = useState<AddToCartStatus>('idle')

  /** Indica si se ha podido añadir. */
  const addToCart = async (item: CartItem): Promise<boolean> => {
    setStatus('pending')
    try {
      await addItem(item)
      setStatus('success')
      return true
    } catch {
      setStatus('error')
      return false
    }
  }

  return { status, addToCart, resetStatus: () => setStatus('idle') }
}
