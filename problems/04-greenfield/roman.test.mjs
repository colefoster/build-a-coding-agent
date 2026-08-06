import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toRoman } from './roman.mjs'

const cases = [
  [1, 'I'],
  [4, 'IV'],
  [9, 'IX'],
  [58, 'LVIII'],
  [40, 'XL'],
  [90, 'XC'],
  [400, 'CD'],
  [1994, 'MCMXCIV'],
  [3999, 'MMMCMXCIX'],
]

for (const [n, expected] of cases) {
  test(`${n} -> ${expected}`, () => {
    assert.equal(toRoman(n), expected)
  })
}
