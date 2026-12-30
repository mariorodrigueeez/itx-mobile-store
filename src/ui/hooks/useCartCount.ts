import { useSyncExternalStore } from 'react'
import { useServices } from '@/ui/context/services-context'

/** Número de productos en la cesta. Se actualiza solo, también desde otra pestaña. */
export function useCartCount(): number {
  const { cartService } = useServices()
  return useSyncExternalStore(cartService.onCountChange, cartService.getCount)
}
