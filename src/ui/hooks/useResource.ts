import { useState } from 'react'

/**
 * Hace una petición al mostrar el componente y permite repetirla.
 *
 * - Hay que usarlo fuera del `<Suspense>` que espera los datos; dentro, la
 *   petición se repetiría.
 * - Si la petición depende de un dato, como el id del producto, hay que pasarlo
 *   también como `key` para que se repita al cambiar.
 */
export function useResource<T>(load: () => Promise<T>) {
  const [promise, setPromise] = useState(load)
  const reload = () => setPromise(load())

  return { promise, reload }
}
