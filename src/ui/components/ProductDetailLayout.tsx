import type { ReactNode } from 'react'

interface ProductDetailLayoutProps {
  image: ReactNode
  children: ReactNode
}

/** Dos columnas compartidas por el detalle y su skeleton, para no mover el contenido al cargar. */
export function ProductDetailLayout({ image, children }: ProductDetailLayoutProps) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-[5fr_6fr] lg:gap-12">
      <div className="md:sticky md:top-24 short:top-4">{image}</div>
      <div>{children}</div>
    </div>
  )
}
