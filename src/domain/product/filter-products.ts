import type { ProductSummary } from './product'

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Filtra por marca y modelo: deben aparecer todas las palabras, en cualquier orden. */
export function filterProducts(products: ProductSummary[], query: string): ProductSummary[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return products

  return products.filter(({ brand, model }) => {
    const text = normalize(`${brand} ${model}`)
    return words.every((word) => text.includes(word))
  })
}
