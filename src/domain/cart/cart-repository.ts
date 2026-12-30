import type { CartItem } from './cart'

export interface CartRepository {
  /** Añade el producto y devuelve el contador de la cesta que responde el API. */
  add(item: CartItem): Promise<number>
}
