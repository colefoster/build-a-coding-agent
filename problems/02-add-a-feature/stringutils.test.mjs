import { test } from 'node:test'
import assert from 'node:assert/strict'
import { titleCase } from './stringutils.mjs'

test('capitalizes each word', () => {
  assert.equal(titleCase('hello world'), 'Hello World')
})

test('lowercases the rest of each word', () => {
  assert.equal(titleCase('the QUICK fox'), 'The Quick Fox')
})

test('handles a single word', () => {
  assert.equal(titleCase('banana'), 'Banana')
})

test('handles extra spacing without crashing', () => {
  assert.equal(titleCase('a b c'), 'A B C')
})
