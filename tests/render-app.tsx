import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { act } from 'react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { vi } from 'vitest'
import { createCartService } from '@/application/cart/cart-service'
import { createProductService } from '@/application/product/product-service'
import type { CartRepository } from '@/domain/cart/cart-repository'
import type { ProductRepository } from '@/domain/product/product-repository'
import { createStorageCartCountStore } from '@/infrastructure/repositories/storage-cart-count-store'
import { CartProvider } from '@/ui/context/CartProvider'
import { ServicesContext } from '@/ui/context/services-context'
import { routes } from '@/ui/router/routes'
import { productDetail, products } from './fixtures'

/** Monta la aplicación completa sustituyendo solo los puertos que llaman al API. */
export function renderApp(path = '/') {
  const productRepository = {
    getAll: vi.fn<ProductRepository['getAll']>().mockResolvedValue(products),
    getById: vi.fn<ProductRepository['getById']>().mockResolvedValue(productDetail),
  }
  const cartRepository = { add: vi.fn<CartRepository['add']>().mockResolvedValue(1) }
  const services = {
    productService: createProductService(productRepository),
    cartService: createCartService(cartRepository, createStorageCartCountStore(localStorage)),
  }
  const router = createMemoryRouter(routes, { initialEntries: [path] })

  const mount = () =>
    act(async () => {
      render(
        <ServicesContext value={services}>
          <CartProvider>
            <RouterProvider router={router} />
          </CartProvider>
        </ServicesContext>,
      )
    })

  return { user: userEvent.setup(), router, productRepository, cartRepository, mount }
}

/**
 * Clic que abre un `<Suspense>`. user-event lo ejecuta fuera de `act` y React no
 * reanuda el render suspendido; así se espera a que termine.
 */
export const clickAndSettle = (element: HTMLElement) => act(async () => element.click())
