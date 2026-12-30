import { useSearchParams } from 'react-router'

const PARAM = 'q'

/** Guarda la búsqueda en la URL: se conserva al recargar, compartir o volver del detalle. */
export function useSearchQuery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get(PARAM) ?? ''

  const setQuery = (value: string) =>
    setSearchParams(value ? { [PARAM]: value } : {}, {
      replace: true,
      preventScrollReset: true,
      flushSync: true, // El input es controlado: debe actualizarse en el mismo evento.
    })

  return [query, setQuery] as const
}
