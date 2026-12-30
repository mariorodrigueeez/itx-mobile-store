import type { ProductSummary } from '@/domain/product/product'

/** Datos que el listado pasa al detalle al abrir un producto. */
export interface ProductLinkState {
  /** Búsqueda activa, para restaurarla al volver. */
  listSearch: string
  /** Datos ya conocidos, que se muestran mientras carga el resto. */
  preview: ProductSummary
}

export const readProductLinkState = (state: unknown): Partial<ProductLinkState> =>
  (state as ProductLinkState | null) ?? {}
