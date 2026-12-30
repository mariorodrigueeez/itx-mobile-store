import { Link } from 'react-router'
import { Breadcrumbs } from './Breadcrumbs'
import { CartIndicator } from './CartIndicator'

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-1 px-4 py-3 sm:px-6">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Mobile Store
        </Link>
        <Breadcrumbs />
        <CartIndicator />
      </div>
    </header>
  )
}
