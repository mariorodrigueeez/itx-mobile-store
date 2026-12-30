import { Icon } from '@/ui/components/Icon'
import { useCart } from '@/ui/context/cart-context'

export function CartIndicator() {
  const { count } = useCart()

  return (
    <p className="ml-auto flex items-center gap-2 font-semibold">
      <Icon name="bag" className="size-6" />
      <span className="max-sm:sr-only">Cesta</span>
      <span
        key={count}
        data-testid="cart-count"
        className="grid h-8 min-w-8 place-items-center rounded-lg bg-lime px-2 font-display text-xl font-extrabold text-ink tabular-nums motion-safe:animate-stick"
      >
        {count}
      </span>
      <span className="sr-only">{count === 1 ? 'producto' : 'productos'}</span>
    </p>
  )
}
