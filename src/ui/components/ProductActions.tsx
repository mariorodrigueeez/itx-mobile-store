import { type SubmitEvent, useState } from 'react'
import type { ProductDetail, ProductOption } from '@/domain/product/product'
import { useAddToCart } from '@/ui/hooks/useAddToCart'
import { Button } from './Button'
import { OptionSelector } from './OptionSelector'

/** Solo se preselecciona cuando no hay nada que elegir. */
const getDefaultCode = (options: ProductOption[]) =>
  options.length === 1 ? (options[0]?.code ?? null) : null

export function ProductActions({ product }: { product: ProductDetail }) {
  const [storageCode, setStorageCode] = useState(() => getDefaultCode(product.storages))
  const [colorCode, setColorCode] = useState(() => getDefaultCode(product.colors))
  const { status, addToCart, resetStatus } = useAddToCart()
  const isPending = status === 'pending'

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    // `required` en los selectores ya impide enviar el formulario incompleto.
    if (storageCode === null || colorCode === null || isPending) return
    void addToCart({ productId: product.id, colorCode, storageCode })
  }

  return (
    <form onSubmit={handleSubmit} onChange={resetStatus} className="mt-8 grid gap-6">
      <OptionSelector
        legend="Almacenamiento"
        name="storage"
        options={product.storages}
        value={storageCode}
        onChange={setStorageCode}
      />
      <OptionSelector
        legend="Color"
        name="color"
        options={product.colors}
        value={colorCode}
        onChange={setColorCode}
      />
      <div>
        <Button type="submit" aria-disabled={isPending} className="w-full aria-disabled:bg-muted">
          {isPending ? 'Añadiendo…' : 'Añadir a la cesta'}
        </Button>
        <p role="status" className="mt-3 min-h-6 text-sm">
          {status === 'success' && (
            <span className="text-success">Producto añadido a la cesta.</span>
          )}
          {status === 'error' && (
            <span className="text-danger">No se ha podido añadir. Vuelve a intentarlo.</span>
          )}
        </p>
      </div>
    </form>
  )
}
