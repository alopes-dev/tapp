// src/lib/id.test.ts
import { newId } from './id'

describe('newId', () => {
  it('produces a non-empty string with the given prefix', () => {
    const id = newId('usr')
    expect(id.startsWith('usr_')).toBe(true)
    expect(id.length).toBeGreaterThan(4)
  })
  it('produces distinct ids on successive calls', () => {
    expect(newId('x')).not.toBe(newId('x'))
  })
})
