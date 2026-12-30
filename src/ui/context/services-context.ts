import { createContext, use } from 'react'
import type { CartService } from '@/application/cart/cart-service'
import type { ProductService } from '@/application/product/product-service'

export interface Services {
  productService: ProductService
  cartService: CartService
}

export const ServicesContext = createContext<Services | null>(null)

export function useServices(): Services {
  const services = use(ServicesContext)
  if (!services) throw new Error('useServices debe usarse dentro de ServicesContext')
  return services
}
