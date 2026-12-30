import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createExpiringCache } from './expiring-cache'

const ONE_HOUR_MS = 3_600_000

describe('createExpiringCache', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it('reutiliza el valor durante una hora, también tras recargar, y después lo revalida', async () => {
    const load = vi.fn<() => Promise<string>>().mockResolvedValueOnce('a').mockResolvedValue('b')
    expect(await createExpiringCache(localStorage).remember('k', load)).toBe('a')

    vi.advanceTimersByTime(ONE_HOUR_MS - 1)
    const reloaded = createExpiringCache(localStorage)
    expect(await reloaded.remember('k', load)).toBe('a')
    expect(load).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(1)
    expect(await reloaded.remember('k', load)).toBe('b')
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('comparte la petición en curso', async () => {
    const load = vi.fn<() => Promise<string>>().mockResolvedValue('a')
    const cache = createExpiringCache(localStorage)
    await Promise.all([cache.remember('k', load), cache.remember('k', load)])
    expect(load).toHaveBeenCalledOnce()
  })

  it('no guarda los errores', async () => {
    const load = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('red'))
      .mockResolvedValue('a')
    const cache = createExpiringCache(localStorage)
    await expect(cache.remember('k', load)).rejects.toThrow('red')
    expect(await cache.remember('k', load)).toBe('a')
  })

  it('funciona aunque el storage falle', async () => {
    const fail = () => {
      throw new Error('QuotaExceededError')
    }
    const broken = { getItem: fail, setItem: fail } as unknown as Storage
    expect(await createExpiringCache(broken).remember('k', async () => 'a')).toBe('a')
  })
})
