/** Bloque decorativo: el tamaño lo define quien lo usa. */
export function Skeleton({ className }: { className: string }) {
  const color = className.includes('bg-') ? '' : 'bg-line'
  return (
    <span aria-hidden className={`block rounded-md motion-safe:animate-pulse ${color} ${className}`} />
  )
}
