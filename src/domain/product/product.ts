export interface ProductSummary {
  id: string
  brand: string
  model: string
  /** `null` cuando el API no informa del precio. */
  price: number | null
  imageUrl: string
}

export interface ProductOption {
  code: number
  /** Vacío cuando el API no informa del nombre. */
  name: string
}

/** Las especificaciones son `null` cuando el API no informa de ellas. */
export interface ProductDetail extends ProductSummary {
  cpu: string | null
  ram: string | null
  operatingSystem: string | null
  screenResolution: string | null
  battery: string | null
  primaryCamera: string | null
  secondaryCamera: string | null
  dimensions: string | null
  weightInGrams: number | null
  colors: ProductOption[]
  storages: ProductOption[]
}
