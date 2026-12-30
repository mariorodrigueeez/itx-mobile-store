import type { ProductDetail, ProductSummary } from '@/domain/product/product'

/** El API devuelve algunas especificaciones como texto o como lista, según el producto. */
type TextOrList = string | string[] | null | undefined

export interface ProductSummaryDto {
  id: string
  brand: string
  model: string
  price: string
  imgUrl: string
}

/** Se conservan las erratas del API (`dimentions`, `secondaryCmera`). */
export interface ProductDetailDto extends ProductSummaryDto {
  cpu?: TextOrList
  ram?: TextOrList
  os?: TextOrList
  /** Contiene la resolución en píxeles; `displayResolution` contiene las pulgadas. */
  displaySize?: TextOrList
  battery?: TextOrList
  primaryCamera?: TextOrList
  secondaryCmera?: TextOrList
  dimentions?: TextOrList
  weight?: string
  options: {
    colors: { code: number; name: string }[]
    storages: { code: number; name: string }[]
  }
}

function toText(value: TextOrList): string | null {
  const text = [value]
    .flat()
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(', ')
  return text === '' || text === '-' ? null : text
}

function toNumber(value: string | undefined): number | null {
  const number = Number.parseFloat(value ?? '')
  return Number.isNaN(number) ? null : number
}

const toOption = ({ code, name }: { code: number; name: string }) => ({ code, name: name.trim() })

export const toProductSummary = (dto: ProductSummaryDto): ProductSummary => ({
  id: dto.id,
  brand: dto.brand,
  model: dto.model,
  price: toNumber(dto.price),
  imageUrl: dto.imgUrl,
})

export const toProductDetail = (dto: ProductDetailDto): ProductDetail => ({
  ...toProductSummary(dto),
  cpu: toText(dto.cpu),
  ram: toText(dto.ram),
  operatingSystem: toText(dto.os),
  screenResolution: toText(dto.displaySize),
  battery: toText(dto.battery),
  primaryCamera: toText(dto.primaryCamera),
  secondaryCamera: toText(dto.secondaryCmera),
  dimensions: toText(dto.dimentions),
  weightInGrams: toNumber(dto.weight),
  colors: dto.options.colors.map(toOption),
  storages: dto.options.storages.map(toOption),
})
