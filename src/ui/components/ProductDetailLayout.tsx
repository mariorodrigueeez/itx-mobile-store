import type { ReactNode } from 'react'

interface ProductDetailLayoutProps {
  image: ReactNode
  children: ReactNode
}

/** Dos columnas compartidas por el detalle y su skeleton, para no mover el contenido al cargar. */
export function ProductDetailLayout({ image, children }: ProductDetailLayoutProps) {
  return (
    <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
      <div className="flex items-center justify-center border border-line p-8 md:sticky md:top-24 md:h-[min(36rem,calc(100dvh-8rem))]">
        {image}
      </div>
      <div>{children}</div>
    </div>
  )
}
