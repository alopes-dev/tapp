import { buildProfileUrl, parseProfileUrl } from './deeplink'

describe('deeplink', () => {
  it('builds a wallet:// profile url', () => {
    expect(buildProfileUrl('robertfox')).toBe('wallet://u/robertfox')
  })
  it('parses a username out of a wallet:// url', () => {
    expect(parseProfileUrl('wallet://u/robertfox')).toBe('robertfox')
  })
  it('parses an https web fallback url', () => {
    expect(parseProfileUrl('https://linkwallet.app/u/janedoe')).toBe('janedoe')
  })
  it('returns null for a non-profile url', () => {
    expect(parseProfileUrl('wallet://settings')).toBeNull()
    expect(parseProfileUrl('not a url')).toBeNull()
  })
})
