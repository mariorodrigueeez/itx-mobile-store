import '@fontsource-variable/sofia-sans'
import '@fontsource-variable/sofia-sans-condensed'
import '@/ui/styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { createServices } from '@/container'
import { CartProvider } from '@/ui/context/CartProvider'
import { ServicesContext } from '@/ui/context/services-context'
import { routes } from '@/ui/router/routes'

const services = createServices()
const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ServicesContext value={services}>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ServicesContext>
  </StrictMode>,
)
