/** Guarda en el navegador el último contador devuelto por el API. */
export interface CartCountStore {
  get(): number
  set(count: number): void
  /** Avisa cuando cambia el contador, también desde otra pestaña. Devuelve una función para dejar de avisar. */
  subscribe(listener: () => void): () => void
}
