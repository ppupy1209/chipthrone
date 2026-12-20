import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rollingDigits } from './rollingDigits.ts'

test('only the changed quote digits have outgoing characters', () => {
  const next = rollingDigits('$185.73', '$185.29')
  assert.equal(next.map(({ char }) => char).join(''), '$185.73')
  assert.deepEqual(next.filter(({ outgoing }) => outgoing).map(({ char, outgoing }) => [outgoing, char]), [['2', '7'], ['9', '3']])
})

test('a thousands separator does not shift the place values', () => {
  const next = rollingDigits('1,000', '999')
  assert.equal(next.map(({ char }) => char).join(''), '1,000')
  assert.deepEqual(next.map(({ outgoing }) => outgoing), [undefined, undefined, '9', '9', '9'])
})

test('an initial or unchanged amount has no rolling digits', () => {
  assert.ok(rollingDigits('181,900', '181,900').every(({ outgoing }) => outgoing === undefined))
})
