export const ONE_HOUR_MS = 60 * 60 * 1000

/** Si cambia el formato de los datos, hay que pasar a `v2` para ignorar los ya guardados. */
const KEY_PREFIX = 'mobile-store:cache:v1:'

interface Entry<T> {
  value: T
  expiresAt: number
}

export interface ExpiringCache {
  /**
   * Devuelve el valor guardado o, si falta o ha caducado, lo pide y lo guarda.
   * Si se pide lo mismo varias veces a la vez, solo se hace una petición.
   */
  remember<T>(key: string, load: () => Promise<T>): Promise<T>
}

export function createExpiringCache(storage: Storage, ttlMs = ONE_HOUR_MS): ExpiringCache {
  const pending = new Map<string, Promise<unknown>>()

  function read<T>(key: string): Entry<T> | null {
    try {
      const raw = storage.getItem(KEY_PREFIX + key)
      const entry = raw ? (JSON.parse(raw) as Entry<T>) : null
      return entry && entry.expiresAt > Date.now() ? entry : null
    } catch {
      return null // No se puede leer o está dañado: se vuelve a pedir.
    }
  }

  function write<T>(key: string, value: T) {
    try {
      const entry: Entry<T> = { value, expiresAt: Date.now() + ttlMs }
      storage.setItem(KEY_PREFIX + key, JSON.stringify(entry))
    } catch {
      // No se puede guardar: la aplicación sigue funcionando sin caché.
    }
  }

  return {
    remember<T>(key: string, load: () => Promise<T>) {
      const inFlight = pending.get(key) as Promise<T> | undefined
      if (inFlight) return inFlight

      const cached = read<T>(key)
      if (cached) return Promise.resolve(cached.value)

      const request = load()
        .then((value) => {
          write(key, value)
          return value
        })
        .finally(() => pending.delete(key))
      pending.set(key, request)
      return request
    },
  }
}
