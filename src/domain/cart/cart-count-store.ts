/** Persistencia en cliente del último contador devuelto por el API. */
export interface CartCountStore {
  get(): number
  set(count: number): void
  /** Avisa de cualquier cambio, también desde otras pestañas. Devuelve cómo cancelar. */
  subscribe(listener: () => void): () => void
}
