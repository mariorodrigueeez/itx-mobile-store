import { expect, it } from 'vitest'
import { products } from '../../../tests/fixtures'
import { filterProducts } from './filter-products'

it.each([
  ['', ['1', '2', '3']],
  ['   ', ['1', '2', '3']],
  ['ACER', ['1', '2']],
  ['idol', ['3']],
  ['z6 acer', ['1']],
  ['ícónia', ['2']],
  ['120', []],
])('filterProducts(%j)', (query, expected) => {
  expect(filterProducts(products, query).map(({ id }) => id)).toEqual(expected)
})
