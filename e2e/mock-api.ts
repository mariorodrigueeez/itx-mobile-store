import type { Page } from '@playwright/test'

const MODELS = ['Liquid Z6 Plus', 'Liquid Z6', 'Iconia Talk S', 'Iconia One 7', 'beTouch E210', 'Predator 8']

const products = Array.from({ length: 24 }, (_, index) => ({
  id: `p${index}`,
  brand: index === 23 ? 'alcatel' : 'Acer',
  model: index === 23 ? 'Flash (2017)' : `${MODELS[index % MODELS.length]} ${index}`,
  price: index === 3 ? '' : String(100 + index * 10),
  imgUrl: '/favicon.svg',
}))

const toDetail = (product: (typeof products)[number]) => ({
  ...product,
  cpu: 'Quad-core 1.3 GHz Cortex-A53',
  ram: '2 GB RAM',
  os: 'Android 6.0 (Marshmallow)',
  displaySize: '720 x 1280 pixels (~294 ppi pixel density)',
  displayResolution: '5.0 inches',
  battery: 'Removable Li-Ion 2000 mAh battery',
  primaryCamera: ['13 MP', 'autofocus'],
  secondaryCmera: '2 MP',
  dimentions: '145.5 x 71.5 x 8.4 mm (5.73 x 2.81 x 0.33 in)',
  weight: '126',
  options: {
    colors: [{ code: 1000, name: 'Black' }],
    storages: [
      { code: 2000, name: '16 GB' },
      { code: 2001, name: '32 GB' },
    ],
  },
})

/** Sustituye el API por datos fijos y registra las peticiones recibidas. */
export async function mockApi(page: Page) {
  const requests: string[] = []
  let count = 0
  const state = { delay: 0, failing: false, requests, lastCartBody: null as unknown }

  await page.route('**/api/**', async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname
    requests.push(`${request.method()} ${path}`)
    if (state.delay) await new Promise((resolve) => setTimeout(resolve, state.delay))
    if (state.failing) return route.fulfill({ status: 500, json: {} })

    if (path === '/api/product') return route.fulfill({ json: products })
    if (path === '/api/cart') {
      state.lastCartBody = request.postDataJSON()
      return route.fulfill({ json: { count: ++count } })
    }
    const product = products.find(({ id }) => path.endsWith(`/${id}`))
    return product
      ? route.fulfill({ json: toDetail(product) })
      : route.fulfill({ status: 500, json: {} })
  })

  return state
}
