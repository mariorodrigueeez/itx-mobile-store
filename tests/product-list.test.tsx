import { screen } from '@testing-library/react'
import { act } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { products } from './fixtures'
import { clickAndSettle, renderApp } from './render-app'

const productLinks = () => screen.queryAllByRole('link', { name: /^(acer|alcatel)/i })

describe('Listado de productos', () => {
  it('muestra el skeleton y después todos los productos', async () => {
    const app = renderApp()
    let resolve!: (value: typeof products) => void
    app.productRepository.getAll.mockReturnValue(new Promise((r) => (resolve = r)))
    await app.mount()
    expect(screen.getByText('Cargando productos…')).toBeInTheDocument()

    await act(async () => resolve(products))

    expect(await screen.findByText('3 productos')).toBeInTheDocument()
    expect(productLinks()).toHaveLength(3)
    expect(productLinks()[0]).toHaveTextContent(/Acer.*Liquid Z6.*120/)
    expect(screen.getByText('Precio no disponible')).toBeInTheDocument()
  })

  it('filtra en tiempo real por marca y modelo y guarda la búsqueda en la URL', async () => {
    const app = renderApp()
    await app.mount()
    const input = screen.getByRole('searchbox', { name: 'Buscar por marca o modelo' })

    await app.user.type(input, 'acer')
    expect(productLinks()).toHaveLength(2)
    await app.user.type(input, ' liquid')
    expect(productLinks()).toHaveLength(1)
    expect(app.router.state.location.search).toBe('?q=acer+liquid')

    await app.user.clear(input)
    expect(productLinks()).toHaveLength(3)
    expect(app.productRepository.getAll).toHaveBeenCalledOnce()
  })

  it('avisa cuando no hay resultados', async () => {
    const app = renderApp('/?q=nokia')
    await app.mount()
    expect(screen.getByText(/Ningún producto coincide con «nokia»/)).toBeInTheDocument()
  })

  it('navega al detalle y vuelve conservando la búsqueda', async () => {
    const app = renderApp('/?q=liquid')
    await app.mount()

    await clickAndSettle(productLinks()[0]!)
    expect(await screen.findByRole('heading', { level: 1, name: 'Acer Liquid Z6' })).toBeVisible()
    expect(app.router.state.location.pathname).toBe('/product/1')

    await clickAndSettle(screen.getByRole('link', { name: /volver al listado/i }))
    expect(await screen.findByRole('searchbox')).toHaveValue('liquid')
  })

  it('permite reintentar tras un error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const app = renderApp()
    app.productRepository.getAll.mockRejectedValueOnce(new Error('red'))
    await app.mount()
    expect(await screen.findByRole('alert')).toHaveTextContent('No se han podido cargar')

    await clickAndSettle(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('3 productos')).toBeInTheDocument()
  })
})
