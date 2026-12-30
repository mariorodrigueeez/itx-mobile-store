import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'
import { mockApi } from './mock-api'

const cards = (page: Page) => page.getByRole('main').getByRole('listitem').getByRole('link')
const search = (page: Page) => page.getByRole('searchbox', { name: 'Buscar por marca o modelo' })
const addButton = (page: Page) => page.getByRole('button', { name: /Añadir|Añadiendo/ })
const cartCount = (page: Page) => page.getByTestId('cart-count')

let api: Awaited<ReturnType<typeof mockApi>>
let errors: string[]

test.beforeEach(async ({ page }) => {
  api = await mockApi(page)
  errors = []
  page.on('pageerror', (error) => errors.push(error.message))
})

test.afterEach(() => expect(errors).toEqual([]))

test('listado: máximo cuatro columnas y sin desbordamiento en ningún ancho', async ({ page }) => {
  await page.goto('/')
  await expect(cards(page)).toHaveCount(24)
  for (const [width, columns] of [[320, 2], [768, 3], [1024, 4], [1920, 4]] as const) {
    await page.setViewportSize({ width, height: 800 })
    const layout = await page.evaluate(() => ({
      columns: getComputedStyle(document.querySelector('main ul')!).gridTemplateColumns.split(' ').length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }))
    expect(layout).toEqual({ columns, overflow: 0 })
  }
})

test('búsqueda: escribe rápido, edita a mitad, borra y soporta textos extremos', async ({ page }) => {
  await page.goto('/')
  await search(page).pressSequentially('liqud')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.type('i')
  await expect(search(page)).toHaveValue('liquid')
  await expect(cards(page)).toHaveCount(8)
  await page.reload()
  await expect(search(page)).toHaveValue('liquid')

  await page.getByRole('button', { name: 'Borrar búsqueda' }).click()
  await expect(search(page)).toBeFocused()
  await expect(cards(page)).toHaveCount(24)

  await search(page).fill('<b>&%?#'.repeat(30))
  await expect(page.getByText('Ningún producto coincide')).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
})

test('navegación: conserva búsqueda y scroll, y no repite peticiones', async ({ page }) => {
  await page.goto('/?q=acer')
  await cards(page).nth(18).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Acer')
  expect(await page.evaluate(() => scrollY)).toBe(0)

  await page.getByRole('link', { name: 'Volver al listado' }).click()
  await expect(search(page)).toHaveValue('acer')
  await expect(cards(page).nth(18)).toBeInViewport()

  await page.goBack()
  await expect(addButton(page)).toBeVisible()
  await page.reload()
  await expect(addButton(page)).toBeVisible()
  expect(api.requests).toEqual(['GET /api/product', 'GET /api/product/p18'])
})

test('cesta: exige opciones, confirma, persiste y actualiza otras pestañas', async ({ page, context }) => {
  await page.goto('/product/p1')
  const otherTab = await context.newPage()
  await mockApi(otherTab)
  await otherTab.goto('/')
  await expect(cartCount(otherTab)).toHaveText('0')

  await addButton(page).click()
  await expect(page.getByText('Elige el almacenamiento')).toBeVisible()
  expect(api.requests).not.toContain('POST /api/cart')

  await page.getByText('32 GB').click()
  await addButton(page).click()
  await expect(cartCount(page)).toHaveText('1')
  await expect(page.getByText('Añadido a la cesta')).toBeInViewport({ ratio: 1 })
  await expect(page.getByText('32 GB · Black')).toBeVisible()
  expect(api.lastCartBody).toEqual({ id: 'p1', colorCode: 1000, storageCode: 2001 })
  await expect(cartCount(otherTab)).toHaveText('1')

  // El aviso no debe tapar el botón: se puede añadir otra unidad enseguida.
  await addButton(page).click({ timeout: 2000 })
  await expect(cartCount(page)).toHaveText('2')

  await page.reload()
  await expect(cartCount(page)).toHaveText('2')
})

test('cesta: un doble clic con red lenta añade una sola unidad', async ({ page }) => {
  await page.goto('/product/p1')
  await page.getByText('16 GB').click()
  api.delay = 400
  await addButton(page).dblclick()
  await expect(cartCount(page)).toHaveText('1')
  expect(api.requests.filter((request) => request.startsWith('POST'))).toHaveLength(1)
})

test('cesta: informa del error y permite reintentar', async ({ page }) => {
  await page.goto('/product/p1')
  await page.getByText('16 GB').click()
  api.failing = true
  await addButton(page).click()
  await expect(page.getByRole('alert')).toContainText('No se ha podido añadir')
  api.failing = false
  await addButton(page).click()
  await expect(cartCount(page)).toHaveText('1')
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('aviso: se cierra solo, pero espera mientras se señala', async ({ page, isMobile }) => {
  test.skip(isMobile, 'No hay puntero en pantallas táctiles')
  await page.clock.install()
  await page.goto('/product/p1')
  await page.getByText('16 GB').click()
  await addButton(page).click()
  const notice = page.getByText('Añadido a la cesta')
  await notice.hover()
  await page.clock.runFor(8000)
  await expect(notice).toBeVisible()
  await page.mouse.move(0, 0)
  await page.clock.runFor(6000)
  await expect(notice).toHaveCount(0)
})

test('carga: skeleton, error y reintento', async ({ page }) => {
  api.delay = 600
  await page.goto('/')
  await expect(page.getByText('Cargando productos…')).toBeAttached()
  await expect(cards(page)).toHaveCount(24)

  api.delay = 0
  await page.goto('/product/no-existe')
  await expect(page.getByRole('alert')).toContainText('No se ha podido cargar el producto')
  await page.evaluate(() => localStorage.clear())
  api.failing = true
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('No se han podido cargar los productos')
  api.failing = false
  await page.getByRole('button', { name: 'Reintentar' }).click()
  await expect(cards(page)).toHaveCount(24)
})

test('caché: revalida pasada una hora e ignora datos corruptos', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  await expect(cards(page)).toHaveCount(24)
  await page.clock.fastForward('59:00')
  await page.reload()
  await expect(cards(page)).toHaveCount(24)
  expect(api.requests).toHaveLength(1)
  await page.clock.fastForward('02:00')
  await page.reload()
  await expect(cards(page)).toHaveCount(24)
  expect(api.requests).toHaveLength(2)

  await page.evaluate(() => {
    for (const key of Object.keys(localStorage)) localStorage.setItem(key, '{roto')
  })
  await page.reload()
  await expect(cards(page)).toHaveCount(24)
  await expect(cartCount(page)).toHaveText('0')
})

test('teclado: se puede comprar sin ratón', async ({ page, browserName, isMobile }) => {
  test.skip(browserName === 'webkit' || isMobile, 'Safari no tabula enlaces por defecto')
  await page.goto('/')
  await expect(cards(page)).toHaveCount(24)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await cards(page).first().focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await expect(addButton(page)).toBeVisible()
  await page.getByRole('radio', { name: '16 GB' }).focus()
  await page.keyboard.press('Space')
  await page.keyboard.press('Enter')
  await expect(cartCount(page)).toHaveText('1')
})

const DEVICES = [
  ['móvil pequeño', 320, 568],
  ['móvil', 390, 844],
  ['móvil en horizontal', 844, 390],
  ['tableta', 768, 1024],
  ['tableta en horizontal', 1024, 768],
  ['escritorio', 1920, 1080],
] as const

for (const [device, width, height] of DEVICES) {
  test(`responsive: ${device} (${width}×${height})`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    const getOverflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

    await page.goto('/')
    await expect(cards(page).first()).toBeInViewport()
    expect(await getOverflow()).toBe(0)

    await page.goto('/product/p1')
    await expect(addButton(page)).toBeVisible()
    expect(await getOverflow()).toBe(0)
    if (width < 768) await expect(addButton(page)).toBeInViewport({ ratio: 1 })

    // La foto se ve entera dentro de su marco.
    const isImageInside = await page.getByRole('img', { name: /Acer/ }).evaluate((image) => {
      const inner = image.getBoundingClientRect()
      const frame = image.parentElement!.getBoundingClientRect()
      return inner.top >= frame.top && inner.bottom <= frame.bottom && inner.width <= frame.width
    })
    expect(isImageInside).toBe(true)

    // Al llegar al final, la barra de compra no tapa las opciones.
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
    await page.getByText('Black').click({ timeout: 2000 })
  })
}

test('detalle: cabe en pantalla sin un scroll residual', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En móvil el contenido va en una columna')
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/product/p1')
  await expect(addButton(page)).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollHeight - innerHeight))
    .toBeLessThanOrEqual(0)
})

for (const path of ['/', '/?q=nada', '/product/p1', '/product/no-existe', '/no-existe']) {
  test(`accesibilidad WCAG AA: ${path}`, async ({ page }) => {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.target}`)).toEqual([])
  })
}
