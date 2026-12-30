import { type SubmitEvent, useState } from 'react'
import type { ProductDetail, ProductOption } from '@/domain/product/product'
import { useAddToCart } from '@/ui/hooks/useAddToCart'
import { getSwatch } from '@/ui/swatch'
import { Button } from './Button'
import { Icon } from './Icon'
import { OptionSelector } from './OptionSelector'

/** Solo se preselecciona cuando no hay nada que elegir. */
const getDefaultCode = (options: ProductOption[]) =>
  options.length === 1 ? (options[0]?.code ?? null) : null

export function ProductActions({ product }: { product: ProductDetail }) {
  const [storageCode, setStorageCode] = useState(() => getDefaultCode(product.storages))
  const [colorCode, setColorCode] = useState(() => getDefaultCode(product.colors))
  const [showErrors, setShowErrors] = useState(false)
  const { status, addToCart, resetStatus } = useAddToCart()
  const isPending = status === 'pending'

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isPending) return
    if (storageCode === null || colorCode === null) {
      setShowErrors(true)
      event.currentTarget.querySelector<HTMLInputElement>('input:invalid')?.focus()
      return
    }
    void addToCart({ productId: product.id, colorCode, storageCode })
  }

  return (
    <form
      noValidate
      aria-label="Opciones de compra"
      onSubmit={handleSubmit}
      onChange={resetStatus}
      className="mt-6 grid gap-5 rounded-2xl bg-white p-5 lg:grid-cols-2"
    >
      <OptionSelector
        legend="Almacenamiento"
        name="storage"
        options={product.storages}
        value={storageCode}
        onChange={setStorageCode}
        error={showErrors && storageCode === null ? 'Elige el almacenamiento' : undefined}
      />
      <OptionSelector
        legend="Color"
        name="color"
        options={product.colors}
        value={colorCode}
        onChange={setColorCode}
        error={showErrors && colorCode === null ? 'Elige un color' : undefined}
        getSwatch={getSwatch}
      />
      <div className="lg:col-span-full">
        <Button type="submit" aria-disabled={isPending} className="w-full">
          {isPending ? 'Añadiendo…' : 'Añadir a la cesta'}
        </Button>
        <p role="status" className="mt-2 min-h-6 font-semibold">
          {status === 'success' && (
            <span className="flex items-center gap-1.5 text-success">
              <Icon name="check" />
              Producto añadido a la cesta.
            </span>
          )}
          {status === 'error' && (
            <span className="flex items-center gap-1.5 text-danger">
              <Icon name="warning" />
              No se ha podido añadir. Vuelve a intentarlo.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
