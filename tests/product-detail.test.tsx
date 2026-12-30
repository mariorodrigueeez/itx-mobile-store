import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderApp } from './render-app'

const addButton = () => screen.getByRole('button', { name: /añadir/i })

describe('Detalle del producto', () => {
  it('muestra imagen, especificaciones y breadcrumbs', async () => {
    const app = renderApp('/product/1')
    await app.mount()

    expect(app.productRepository.getById).toHaveBeenCalledWith('1')
    expect(screen.getByRole('img', { name: 'Acer Liquid Z6' })).toHaveAttribute('src', '/1.jpg')
    expect(screen.getByText('Precio:').parentElement).toHaveTextContent(/120/)
    for (const [label, value] of [
      ['Marca', 'Acer'],
      ['Modelo', 'Liquid Z6'],
      ['CPU', 'Quad-core 1.3 GHz'],
      ['RAM', '2 GB RAM'],
      ['Sistema operativo', 'Android 6.0'],
      ['Resolución de pantalla', '720 x 1280 pixels'],
      ['Batería', '2000 mAh'],
      ['Cámara principal', '13 MP, autofocus'],
      ['Cámara secundaria', 'No disponible'],
      ['Dimensiones', '145 x 71 x 8 mm'],
      ['Peso', '126 g'],
    ] as const) {
      expect(screen.getByText(label).nextElementSibling).toHaveTextContent(value)
    }

    const breadcrumbs = within(screen.getByRole('navigation', { name: 'Migas de pan' }))
    expect(breadcrumbs.getByText('Acer Liquid Z6')).toHaveAttribute('aria-current', 'page')
    expect(breadcrumbs.getByRole('link', { name: 'Productos' })).toHaveAttribute('href', '/')
  })

  it('preselecciona la opción única y exige elegir cuando hay varias', async () => {
    const app = renderApp('/product/1')
    await app.mount()

    expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '16 GB' })).not.toBeChecked()

    await app.user.click(addButton())
    expect(app.cartRepository.add).not.toHaveBeenCalled()
    expect(screen.getByRole('group', { name: 'Almacenamiento' })).toHaveAccessibleDescription(
      'Elige el almacenamiento',
    )
    expect(screen.getByRole('radio', { name: '16 GB' })).toHaveFocus()
  })

  it('añade a la cesta y muestra y persiste el contador que devuelve el API', async () => {
    const app = renderApp('/product/1')
    app.cartRepository.add.mockResolvedValue(4)
    await app.mount()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0')

    await app.user.click(screen.getByRole('radio', { name: '32 GB' }))
    await app.user.click(addButton())

    expect(app.cartRepository.add).toHaveBeenCalledExactlyOnceWith({
      productId: '1',
      colorCode: 1000,
      storageCode: 2001,
    })
    const notice = await screen.findByText('Añadido a la cesta')
    expect(notice.closest('[role=status]')).toHaveTextContent('Acer Liquid Z632 GB · Black')
    expect(screen.getByTestId('cart-count')).toHaveTextContent('4')
    expect(localStorage.getItem('mobile-store:cart-count')).toBe('4')

    await app.user.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
    expect(screen.queryByText('Añadido a la cesta')).not.toBeInTheDocument()
  })

  it('recupera el contador persistido al abrir la aplicación', async () => {
    localStorage.setItem('mobile-store:cart-count', '7')
    await renderApp('/').mount()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('7')
  })

  it('informa si falla al añadir y mantiene el contador', async () => {
    const app = renderApp('/product/1')
    app.cartRepository.add.mockRejectedValue(new Error('red'))
    await app.mount()

    await app.user.click(screen.getByRole('radio', { name: '16 GB' }))
    await app.user.click(addButton())

    expect(await screen.findByText(/No se ha podido añadir/)).toBeInTheDocument()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0')
  })

  it('muestra un error si el producto no se puede cargar', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const app = renderApp('/product/nope')
    app.productRepository.getById.mockRejectedValue(new Error('500'))
    await app.mount()
    expect(await screen.findByRole('alert')).toHaveTextContent('No se ha podido cargar el producto')
  })
})

it('muestra la página 404 en rutas desconocidas', async () => {
  await renderApp('/no-existe').mount()
  expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
})
