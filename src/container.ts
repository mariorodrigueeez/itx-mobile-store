import { createCartService } from '@/application/cart/cart-service'
import { createProductService } from '@/application/product/product-service'
import { createExpiringCache } from '@/infrastructure/cache/expiring-cache'
import { createHttpClient } from '@/infrastructure/http/http-client'
import { createApiCartRepository } from '@/infrastructure/repositories/api-cart-repository'
import { createApiProductRepository } from '@/infrastructure/repositories/api-product-repository'
import { createStorageCartCountStore } from '@/infrastructure/repositories/storage-cart-count-store'
import type { Services } from '@/ui/context/services-context'

/** Crea los servicios y les indica de dónde obtener y dónde guardar los datos. */
export function createServices(): Services {
  const http = createHttpClient(import.meta.env.VITE_API_BASE_URL ?? '')
  const cache = createExpiringCache(window.localStorage)

  return {
    productService: createProductService(createApiProductRepository(http, cache)),
    cartService: createCartService(
      createApiCartRepository(http),
      createStorageCartCountStore(window.localStorage),
    ),
  }
}
