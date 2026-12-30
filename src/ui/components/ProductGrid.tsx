import type { ReactNode } from 'react'

/** Rejilla adaptativa con un máximo de cuatro elementos por fila. */
export function ProductGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3 lg:grid-cols-4 [&>li]:border-r [&>li]:border-b [&>li]:border-line">
      {children}
    </ul>
  )
}
