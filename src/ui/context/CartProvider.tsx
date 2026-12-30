import { type ReactNode, useCallback, useMemo, useSyncExternalStore } from 'react'
import type { CartItem } from '@/domain/cart/cart'
import { CartContext } from './cart-context'
import { useServices } from './services-context'

export function CartProvider({ children }: { children: ReactNode }) {
  const { cartService } = useServices()
  const count = useSyncExternalStore(cartService.onCountChange, cartService.getCount)

  const addItem = useCallback(
    async (item: CartItem) => {
      await cartService.addItem(item)
    },
    [cartService],
  )
  const value = useMemo(() => ({ count, addItem }), [count, addItem])

  return <CartContext value={value}>{children}</CartContext>
}
