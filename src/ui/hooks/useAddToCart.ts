import { useState } from 'react'
import type { CartItem } from '@/domain/cart/cart'
import { useCart } from '@/ui/context/cart-context'

export type AddToCartStatus = 'idle' | 'pending' | 'success' | 'error'

export function useAddToCart() {
  const { addItem } = useCart()
  const [status, setStatus] = useState<AddToCartStatus>('idle')

  const addToCart = async (item: CartItem) => {
    setStatus('pending')
    try {
      await addItem(item)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return { status, addToCart, resetStatus: () => setStatus('idle') }
}
