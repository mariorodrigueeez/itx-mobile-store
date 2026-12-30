import { Link } from 'react-router'
import { EmptySlot } from '@/ui/components/EmptySlot'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <title>Página no encontrada | Mobile Store</title>
      <EmptySlot>
        <h1 className="font-display text-4xl leading-none font-extrabold text-balance sm:text-5xl">
          Página no encontrada
        </h1>
        <p className="mt-3 mb-6 text-lg text-muted">La dirección no existe o ha cambiado.</p>
        <Link
          to="/"
          className="inline-flex min-h-14 items-center rounded-xl bg-primary px-7 text-lg font-bold text-white transition-colors hover:bg-primary-dark"
        >
          Ver todos los productos
        </Link>
      </EmptySlot>
    </div>
  )
}
