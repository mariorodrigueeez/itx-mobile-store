import { useEffect, useRef } from 'react'
import { type Location, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Header } from './Header'

/** El listado recupera su posición al volver; el resto de páginas empieza arriba. */
const getScrollKey = ({ pathname, search, key }: Location) =>
  pathname === '/' ? `list${search}` : key

export function RootLayout() {
  const mainRef = useFocusOnNavigation<HTMLElement>()

  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-xl bg-lime px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20"
      >
        Saltar al contenido
      </a>
      <Header />
      <main ref={mainRef} id="content" tabIndex={-1} className="pb-4 outline-none">
        <Outlet />
      </main>
      <ScrollRestoration getKey={getScrollKey} />
    </>
  )
}

/** Al cambiar de página lleva el foco al contenido, para quien usa teclado o lector de pantalla. */
function useFocusOnNavigation<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname
    ref.current?.focus({ preventScroll: true })
  }, [pathname])

  return ref
}
