import type { ReactNode } from 'react'

/** Mensaje para cuando no hay resultados, hay un error o la página no existe. */
export function EmptySlot({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
      <span
        aria-hidden
        className="h-44 w-32 shrink-0 -rotate-3 rounded-xl border-2 border-dashed border-control"
      />
      <div className="w-full max-w-prose min-w-0">{children}</div>
    </div>
  )
}
