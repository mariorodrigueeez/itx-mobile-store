import { useState } from 'react'

/**
 * Lanza una petición al montar y conserva su promesa para leerla con `use()`.
 *
 * Debe llamarse por encima del `<Suspense>` que la espera: React descarta el
 * estado de los componentes que se suspenden en su primer render. Si la petición
 * depende de un parámetro, el componente debe recibirlo también como `key`.
 */
export function useResource<T>(load: () => Promise<T>) {
  const [promise, setPromise] = useState(load)
  const reload = () => setPromise(load())

  return { promise, reload }
}
