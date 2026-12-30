import { type SubmitEvent, useCallback, useState } from 'react'
import type { ProductDetail, ProductOption } from '@/domain/product/product'
import { useAddToCart } from '@/ui/hooks/useAddToCart'
import { formatPrice } from '@/ui/format'
import { getSwatch } from '@/ui/swatch'
import { AddedToCartToast } from './AddedToCartToast'
import { Button } from './Button'
import { Icon } from './Icon'
import { OptionSelector } from './OptionSelector'

/** Solo se preselecciona cuando no hay nada que elegir. */
const getDefaultCode = (options: ProductOption[]) =>
  options.length === 1 ? (options[0]?.code ?? null) : null

const getOptionName = (options: ProductOption[], code: number) =>
  options.find((option) => option.code === code)?.name ?? ''

/** Última unidad añadida; `id` cambia en cada compra para volver a mostrar el aviso. */
interface Addition {
  id: number
  options: string[]
}

export function ProductActions({ product }: { product: ProductDetail }) {
  const [storageCode, setStorageCode] = useState(() => getDefaultCode(product.storages))
  const [colorCode, setColorCode] = useState(() => getDefaultCode(product.colors))
  const [showErrors, setShowErrors] = useState(false)
  const { status, addToCart, resetStatus } = useAddToCart()
  const [addition, setAddition] = useState<Addition | null>(null)
  const closeToast = useCallback(() => setAddition(null), [])
  const isPending = status === 'pending'

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isPending) return
    if (storageCode === null || colorCode === null) {
      setShowErrors(true)
      event.currentTarget.querySelector<HTMLInputElement>('input:invalid')?.focus()
      return
    }
    const isAdded = await addToCart({ productId: product.id, colorCode, storageCode })
    if (!isAdded) return
    const options = [
      getOptionName(product.storages, storageCode),
      getOptionName(product.colors, colorCode),
    ].filter(Boolean)
    setAddition((previous) => ({ id: (previous?.id ?? 0) + 1, options }))
  }

  return (
    <form
      noValidate
      aria-label="Opciones de compra"
      onSubmit={(event) => void handleSubmit(event)}
      onChange={resetStatus}
      className="relative mt-4 grid gap-4 rounded-2xl bg-white p-5 lg:grid-cols-2"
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
      {/* En móvil, barra fija: la compra queda a mano sin recorrer toda la ficha. */}
      <div className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-10 max-md:border-t max-md:border-line max-md:bg-white max-md:px-4 max-md:py-3 sm:max-md:px-6 lg:col-span-full">
        <div className="flex items-center gap-4">
          <p
            aria-hidden
            className={`md:hidden ${product.price === null ? 'text-sm text-muted' : 'font-display text-3xl font-bold whitespace-nowrap'}`}
          >
            {formatPrice(product.price)}
          </p>
          <Button type="submit" aria-disabled={isPending} className="grow">
            {isPending ? 'Añadiendo…' : 'Añadir a la cesta'}
          </Button>
        </div>
        {status === 'error' && (
          <p role="alert" className="mt-3 flex items-center gap-1.5 font-semibold text-danger">
            <Icon name="warning" />
            No se ha podido añadir. Vuelve a intentarlo.
          </p>
        )}
      </div>
      {/* Siempre presente: así los lectores de pantalla anuncian el aviso cuando aparece. */}
      <div role="status" className="absolute">
        {addition && (
          <AddedToCartToast
            key={addition.id}
            product={product}
            options={addition.options}
            onClose={closeToast}
          />
        )}
      </div>
    </form>
  )
}
