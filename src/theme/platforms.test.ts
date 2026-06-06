import { platforms, getPlatform, buildPlatformUrl } from './platforms'

describe('platform registry', () => {
  it('includes key social, portfolio, and contact platforms', () => {
    expect(platforms.instagram.category).toBe('social')
    expect(platforms.website.category).toBe('portfolio')
    expect(platforms.email.category).toBe('contact')
  })

  it('each platform has a color and icon', () => {
    for (const key of Object.keys(platforms)) {
      expect(platforms[key].color).toMatch(/^#/)
      expect(platforms[key].icon.length).toBeGreaterThan(0)
    }
  })

  it('getPlatform returns the custom fallback for unknown keys', () => {
    expect(getPlatform('totally-unknown').category).toBe('custom')
  })

  it('buildPlatformUrl applies the template for a handle', () => {
    expect(buildPlatformUrl('instagram', 'robertfox')).toBe('https://instagram.com/robertfox')
  })

  it('buildPlatformUrl handles email, phone, and whatsapp specially', () => {
    expect(buildPlatformUrl('email', 'a@b.com')).toBe('mailto:a@b.com')
    expect(buildPlatformUrl('phone', '+15551234')).toBe('tel:+15551234')
    expect(buildPlatformUrl('whatsapp', '+15551234')).toBe('https://wa.me/15551234')
  })

  it('buildPlatformUrl returns a full URL unchanged for website/custom', () => {
    expect(buildPlatformUrl('website', 'https://robertfox.com')).toBe('https://robertfox.com')
    expect(buildPlatformUrl('custom', 'robertfox.com')).toBe('https://robertfox.com')
  })
})
