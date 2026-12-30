import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="py-16">
      <title>Página no encontrada | Mobile Store</title>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Página no encontrada</h1>
      <p className="mt-3 mb-6 text-muted">La dirección no existe o ha cambiado.</p>
      <Link to="/" className="font-medium underline underline-offset-4">
        Ver todos los productos
      </Link>
    </div>
  )
}
