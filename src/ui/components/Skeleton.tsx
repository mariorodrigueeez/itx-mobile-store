/** Bloque decorativo: el tamaño lo define quien lo usa. */
export function Skeleton({ className }: { className: string }) {
  return (
    <span aria-hidden className={`block rounded-sm bg-line/70 motion-safe:animate-pulse ${className}`} />
  )
}
