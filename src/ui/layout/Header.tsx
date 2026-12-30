import { Link } from 'react-router'
import { Breadcrumbs } from './Breadcrumbs'
import { CartIndicator } from './CartIndicator'

export function Header() {
  return (
    <header
      style={{ viewTransitionName: 'header' }}
      className="on-primary sticky top-0 z-10 overflow-x-clip bg-primary text-white short:static"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-4 py-2 sm:px-6">
        <Link
          to="/"
          className="flex min-h-12 items-center gap-2.5 font-display text-2xl font-extrabold"
        >
          <Logo />
          Mobile Store
        </Link>
        <Breadcrumbs />
        <CartIndicator />
      </div>
    </header>
  )
}

function Logo() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-9">
      <path d="M7 2h13l9 9v14a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" className="fill-lime" />
      <path d="M20 2v6a3 3 0 0 0 3 3h6Z" className="fill-white" />
      <rect x="10" y="9" width="9" height="16" rx="2" className="fill-primary" />
    </svg>
  )
}
