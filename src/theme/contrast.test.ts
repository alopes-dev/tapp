import { readableText } from './contrast'

describe('readableText', () => {
  it('returns dark text on light backgrounds', () => {
    expect(readableText('#FFFFFF')).toBe('#0A0A0A')
    expect(readableText('#FFFC00')).toBe('#0A0A0A') // yellow
  })
  it('returns white text on dark/saturated backgrounds', () => {
    expect(readableText('#0A0A0A')).toBe('#FFFFFF')
    expect(readableText('#1877F2')).toBe('#FFFFFF') // blue
  })
  it('falls back to dark for malformed input', () => {
    expect(readableText('')).toBe('#0A0A0A')
    expect(readableText('#abc')).toBe('#0A0A0A')
  })
})
