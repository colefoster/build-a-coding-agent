import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fizzbuzz } from './fizzbuzz.mjs'

test('multiples of 3 are Fizz', () => {
  assert.equal(fizzbuzz(3), 'Fizz')
  assert.equal(fizzbuzz(9), 'Fizz')
})

test('multiples of 5 are Buzz', () => {
  assert.equal(fizzbuzz(5), 'Buzz')
  assert.equal(fizzbuzz(20), 'Buzz')
})

test('multiples of 15 are FizzBuzz', () => {
  assert.equal(fizzbuzz(15), 'FizzBuzz')
  assert.equal(fizzbuzz(30), 'FizzBuzz')
})

test('other numbers are the number as a string', () => {
  assert.equal(fizzbuzz(1), '1')
  assert.equal(fizzbuzz(7), '7')
})
