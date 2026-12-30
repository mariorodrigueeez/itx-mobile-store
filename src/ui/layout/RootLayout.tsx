import { type Location, Outlet, ScrollRestoration } from 'react-router'
import { Header } from './Header'

/** El listado recupera su posición al volver; el resto de páginas empieza arriba. */
const getScrollKey = ({ pathname, search, key }: Location) =>
  pathname === '/' ? `list${search}` : key

export function RootLayout() {
  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-md bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <ScrollRestoration getKey={getScrollKey} />
    </>
  )
}
