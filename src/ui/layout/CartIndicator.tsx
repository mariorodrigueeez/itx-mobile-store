import { useCart } from '@/ui/context/cart-context'

export function CartIndicator() {
  const { count } = useCart()

  return (
    <p className="ml-auto flex items-center gap-2 text-sm">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.75]">
        <path d="M5 8h14l1 12H4L5 8Z" strokeLinejoin="round" />
        <path d="M9 10V7a3 3 0 0 1 6 0v3" strokeLinecap="round" />
      </svg>
      <span className="max-sm:sr-only">Cesta</span>
      <span
        data-testid="cart-count"
        className="min-w-6 rounded-full bg-ink px-1.5 py-0.5 text-center text-xs font-semibold text-white tabular-nums"
      >
        {count}
      </span>
      <span className="sr-only">{count === 1 ? 'producto' : 'productos'}</span>
    </p>
  )
}
