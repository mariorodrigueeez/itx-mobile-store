import type { RouteObject } from 'react-router'
import { RootLayout } from '@/ui/layout/RootLayout'
import { NotFoundPage } from '@/ui/pages/NotFoundPage'
import { ProductDetailPage } from '@/ui/pages/ProductDetailPage'
import { ProductListPage } from '@/ui/pages/ProductListPage'
import { UnexpectedErrorPage } from '@/ui/pages/UnexpectedErrorPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <UnexpectedErrorPage />,
    children: [
      { index: true, element: <ProductListPage /> },
      { path: 'product/:productId', element: <ProductDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
