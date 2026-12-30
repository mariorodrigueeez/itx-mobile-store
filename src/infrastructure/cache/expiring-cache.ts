export const ONE_HOUR_MS = 60 * 60 * 1000

/** Se incrementa al cambiar la forma de los datos, para ignorar entradas antiguas. */
const KEY_PREFIX = 'mobile-store:cache:v1:'

interface Entry<T> {
  value: T
  expiresAt: number
}

export interface ExpiringCache {
  /**
   * Devuelve el valor guardado o, si falta o ha caducado, lo pide y lo guarda.
   * Las peticiones simultáneas de la misma clave comparten promesa.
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
      return null // Storage bloqueado o entrada corrupta: se vuelve a pedir.
    }
  }

  function write<T>(key: string, value: T) {
    try {
      const entry: Entry<T> = { value, expiresAt: Date.now() + ttlMs }
      storage.setItem(KEY_PREFIX + key, JSON.stringify(entry))
    } catch {
      // Storage lleno o bloqueado: la aplicación sigue funcionando sin caché.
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
