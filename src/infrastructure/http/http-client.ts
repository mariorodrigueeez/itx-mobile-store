export class HttpError extends Error {
  readonly status: number

  constructor(status: number, url: string) {
    super(`Error ${status} en ${url}`)
    this.name = 'HttpError'
    this.status = status
  }
}

export interface HttpClient {
  get<T>(path: string): Promise<T>
  post<T>(path: string, body: unknown): Promise<T>
}

/** Amplio porque el servidor de la prueba puede tardar en arrancar tras un rato inactivo. */
const TIMEOUT_MS = 60_000

export function createHttpClient(baseUrl: string): HttpClient {
  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const url = `${baseUrl}${path}`
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) })
    if (!response.ok) throw new HttpError(response.status, url)
    return response.json() as Promise<T>
  }

  return {
    get: (path) => request(path),
    post: (path, body) =>
      request(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
  }
}
