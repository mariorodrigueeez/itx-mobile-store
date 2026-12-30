import { createContext, use } from 'react'
import type { CartItem } from '@/domain/cart/cart'

interface CartContextValue {
  count: number
  addItem: (item: CartItem) => Promise<void>
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart(): CartContextValue {
  const cart = use(CartContext)
  if (!cart) throw new Error('useCart debe usarse dentro de CartProvider')
  return cart
}
