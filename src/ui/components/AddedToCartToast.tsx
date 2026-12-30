import { useEffect, useState } from 'react'
import type { ProductSummary } from '@/domain/product/product'
import { Icon } from './Icon'
import { ProductImage } from './ProductImage'

const VISIBLE_MS = 5000

interface AddedToCartToastProps {
  product: ProductSummary
  /** Opciones elegidas, ya listas para mostrar. */
  options: string[]
  onClose: () => void
}

/** Confirmación junto a la cesta. Se cierra sola, salvo que se esté leyendo o usando. */
export function AddedToCartToast({ product, options, onClose }: AddedToCartToastProps) {
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(onClose, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [isPaused, onClose])

  return (
    <div
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="fixed inset-x-4 top-28 z-20 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_-8px_rgb(21_20_61/0.35)] motion-safe:animate-toast sm:top-20 sm:right-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] sm:left-auto sm:w-96 short:top-4"
    >
      <ProductImage src={product.imageUrl} alt="" className="h-20 w-auto shrink-0" />
      <div className="min-w-0 grow">
        <p className="flex items-center gap-1.5 font-bold text-success">
          <span className="grid size-6 place-items-center rounded-full bg-success text-white">
            <Icon name="check" className="size-4 stroke-3" />
          </span>
          Añadido a la cesta
        </p>
        <p className="mt-1.5 font-display text-xl leading-tight font-extrabold text-balance">
          {product.brand} {product.model}
        </p>
        <p className="text-muted">{options.join(' · ')}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="grid size-11 shrink-0 cursor-pointer place-items-center self-start rounded-lg text-muted transition-colors hover:bg-ground hover:text-ink"
      >
        <span className="sr-only">Cerrar aviso</span>
        <Icon name="close" />
      </button>
    </div>
  )
}
