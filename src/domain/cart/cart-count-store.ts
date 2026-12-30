/** Persistencia en cliente del último contador devuelto por el API. */
export interface CartCountStore {
  get(): number
  set(count: number): void
}
