import type { ReactNode } from 'react'

/** Rejilla adaptativa con un máximo de cuatro elementos por fila. */
export function ProductGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{children}</ul>
  )
}
