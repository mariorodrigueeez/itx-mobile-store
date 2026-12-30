import type { ProductDetail, ProductSummary } from '@/domain/product/product'

export const products: ProductSummary[] = [
  { id: '1', brand: 'Acer', model: 'Liquid Z6', price: 120, imageUrl: '/1.jpg' },
  { id: '2', brand: 'Acer', model: 'Iconia Talk S', price: null, imageUrl: '/2.jpg' },
  { id: '3', brand: 'alcatel', model: 'Idol 5', price: 200, imageUrl: '/3.jpg' },
]

export const productDetail: ProductDetail = {
  ...products[0]!,
  cpu: 'Quad-core 1.3 GHz',
  ram: '2 GB RAM',
  operatingSystem: 'Android 6.0',
  screenResolution: '720 x 1280 pixels',
  battery: '2000 mAh',
  primaryCamera: '13 MP, autofocus',
  secondaryCamera: null,
  dimensions: '145 x 71 x 8 mm',
  weightInGrams: 126,
  colors: [{ code: 1000, name: 'Black' }],
  storages: [
    { code: 2000, name: '16 GB' },
    { code: 2001, name: '32 GB' },
  ],
}
