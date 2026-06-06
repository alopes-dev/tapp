import { validateUrl, validateUsername } from './validation'

describe('validateUrl', () => {
  it('accepts http and https urls', () => {
    expect(validateUrl('https://x.com').valid).toBe(true)
    expect(validateUrl('http://x.com/a/b').valid).toBe(true)
  })
  it('accepts mailto and tel schemes', () => {
    expect(validateUrl('mailto:a@b.com').valid).toBe(true)
    expect(validateUrl('tel:+15551234').valid).toBe(true)
  })
  it('rejects empty or malformed values with a message', () => {
    expect(validateUrl('').valid).toBe(false)
    const r = validateUrl('not a url')
    expect(r.valid).toBe(false)
    if (!r.valid) expect(r.error.length).toBeGreaterThan(0)
  })
})

describe('validateUsername', () => {
  const taken = ['robertfox', 'janedoe']
  it('accepts a valid, available username', () => {
    expect(validateUsername('newuser', taken).valid).toBe(true)
  })
  it('rejects too-short usernames', () => {
    expect(validateUsername('ab', taken).valid).toBe(false)
  })
  it('rejects illegal characters', () => {
    expect(validateUsername('bad name!', taken).valid).toBe(false)
  })
  it('rejects taken usernames case-insensitively', () => {
    expect(validateUsername('RobertFox', taken).valid).toBe(false)
  })
})
