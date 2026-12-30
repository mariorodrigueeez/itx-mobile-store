import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createExpiringCache } from '../cache/expiring-cache'
import { createHttpClient, HttpError } from '../http/http-client'
import { createApiCartRepository } from './api-cart-repository'
import { createApiProductRepository } from './api-product-repository'

const fetchMock = vi.fn<typeof fetch>()
const http = createHttpClient('https://api.test')

beforeEach(() => vi.stubGlobal('fetch', fetchMock))
afterEach(() => {
  vi.unstubAllGlobals()
  fetchMock.mockReset()
})

const dto = {
  id: 'a',
  brand: 'Acer',
  model: 'Z6',
  price: '',
  imgUrl: '/a.jpg',
  cpu: ['Octa-core', 'Quad-core'],
  ram: '2 GB RAM',
  os: 'Android',
  displaySize: '720 x 1280 pixels',
  displayResolution: '5.0 inches',
  battery: '',
  primaryCamera: ['13 MP', 'autofocus', ''],
  secondaryCmera: '2 MP',
  dimentions: '-',
  weight: '130.6',
  options: { colors: [{ code: 1, name: 'Black' }], storages: [{ code: 2, name: ' ' }] },
}

it('normaliza el detalle del API al dominio', async () => {
  fetchMock.mockResolvedValue(Response.json(dto))
  const repository = createApiProductRepository(http, createExpiringCache(localStorage))

  expect(await repository.getById('a')).toEqual({
    id: 'a',
    brand: 'Acer',
    model: 'Z6',
    price: null,
    imageUrl: '/a.jpg',
    cpu: 'Octa-core, Quad-core',
    ram: '2 GB RAM',
    operatingSystem: 'Android',
    screenResolution: '720 x 1280 pixels',
    battery: null,
    primaryCamera: '13 MP, autofocus',
    secondaryCamera: '2 MP',
    dimensions: null,
    weightInGrams: 130.6,
    colors: [{ code: 1, name: 'Black' }],
    storages: [{ code: 2, name: '' }],
  })
  expect(fetchMock.mock.calls[0]?.[0]).toBe('https://api.test/api/product/a')
})

it('envía id, color y almacenamiento a la cesta y devuelve el contador', async () => {
  fetchMock.mockResolvedValue(Response.json({ count: 3 }))

  const count = await createApiCartRepository(http).add({
    productId: 'a',
    colorCode: 1,
    storageCode: 2,
  })

  expect(count).toBe(3)
  const [url, init] = fetchMock.mock.calls[0]!
  expect(url).toBe('https://api.test/api/cart')
  expect(init?.method).toBe('POST')
  expect(JSON.parse(init?.body as string)).toEqual({ id: 'a', colorCode: 1, storageCode: 2 })
})

it('lanza HttpError si la respuesta no es correcta', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 500 }))
  await expect(http.get('/x')).rejects.toEqual(new HttpError(500, 'https://api.test/x'))
})
