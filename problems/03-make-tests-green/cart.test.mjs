import { test } from 'node:test'
import assert from 'node:assert/strict'
import { subtotal, applyDiscount } from './cart.mjs'

test('subtotal multiplies price by quantity', () => {
  const items = [
    { name: 'apple', price: 2, qty: 3 },   // 6
    { name: 'bread', price: 4, qty: 2 },   // 8
  ]
  assert.equal(subtotal(items), 14)
})

test('subtotal of an empty cart is 0', () => {
  assert.equal(subtotal([]), 0)
})

test('applyDiscount subtracts a percentage', () => {
  assert.equal(applyDiscount(200, 10), 180)
})

test('applyDiscount of 0% is unchanged', () => {
  assert.equal(applyDiscount(50, 0), 50)
})
