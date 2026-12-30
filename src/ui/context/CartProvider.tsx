import { type ReactNode, useCallback, useMemo, useState } from 'react'
import type { CartItem } from '@/domain/cart/cart'
import { CartContext } from './cart-context'
import { useServices } from './services-context'

export function CartProvider({ children }: { children: ReactNode }) {
  const { cartService } = useServices()
  const [count, setCount] = useState(cartService.getCount)

  const addItem = useCallback(
    async (item: CartItem) => setCount(await cartService.addItem(item)),
    [cartService],
  )
  const value = useMemo(() => ({ count, addItem }), [count, addItem])

  return <CartContext value={value}>{children}</CartContext>
}
