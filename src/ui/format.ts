const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})
const decimal = new Intl.NumberFormat('es-ES')

export const formatPrice = (price: number | null) =>
  price === null ? 'Precio no disponible' : euros.format(price)

export const formatWeight = (grams: number | null) =>
  grams === null ? null : `${decimal.format(grams)} g`
