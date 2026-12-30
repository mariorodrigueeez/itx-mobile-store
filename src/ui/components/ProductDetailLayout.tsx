import type { ReactNode } from 'react'

interface ProductDetailLayoutProps {
  image: ReactNode
  children: ReactNode
}

/** Dos columnas compartidas por el detalle y su skeleton, para no mover el contenido al cargar. */
export function ProductDetailLayout({ image, children }: ProductDetailLayoutProps) {
  return (
    <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-14">
      <div className="md:sticky md:top-24">{image}</div>
      <div>{children}</div>
    </div>
  )
}
