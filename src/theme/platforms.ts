import { LinkCategory } from '../types'

export type PlatformDef = {
  key: string
  label: string
  category: LinkCategory
  color: string
  icon: string // emoji placeholder; replaced with SVG component map in a UI phase
  /** {h} is replaced with the user's handle/value */
  template: string
}

export const platforms: Record<string, PlatformDef> = {
  facebook: { key: 'facebook', label: 'Facebook', category: 'social', color: '#1877F2', icon: '📘', template: 'https://facebook.com/{h}' },
  snapchat: { key: 'snapchat', label: 'SnapChat', category: 'social', color: '#FFFC00', icon: '👻', template: 'https://snapchat.com/add/{h}' },
  instagram: { key: 'instagram', label: 'Instagram', category: 'social', color: '#E1306C', icon: '📷', template: 'https://instagram.com/{h}' },
  linkedin: { key: 'linkedin', label: 'LinkedIn', category: 'social', color: '#0A66C2', icon: '💼', template: 'https://linkedin.com/in/{h}' },
  twitter: { key: 'twitter', label: 'X / Twitter', category: 'social', color: '#1A1A1A', icon: '𝕏', template: 'https://x.com/{h}' },
  tiktok: { key: 'tiktok', label: 'TikTok', category: 'social', color: '#000000', icon: '🎵', template: 'https://tiktok.com/@{h}' },
  youtube: { key: 'youtube', label: 'YouTube', category: 'social', color: '#FF0000', icon: '▶️', template: 'https://youtube.com/@{h}' },
  github: { key: 'github', label: 'GitHub', category: 'social', color: '#181717', icon: '🐙', template: 'https://github.com/{h}' },
  behance: { key: 'behance', label: 'Behance', category: 'social', color: '#1769FF', icon: '🅱️', template: 'https://behance.net/{h}' },
  dribbble: { key: 'dribbble', label: 'Dribbble', category: 'social', color: '#EA4C89', icon: '🏀', template: 'https://dribbble.com/{h}' },

  website: { key: 'website', label: 'Website', category: 'portfolio', color: '#1A1A1A', icon: '🔗', template: '{h}' },
  notion: { key: 'notion', label: 'Notion', category: 'portfolio', color: '#000000', icon: '📝', template: '{h}' },
  figma: { key: 'figma', label: 'Figma', category: 'portfolio', color: '#F24E1E', icon: '🎨', template: '{h}' },
  appstore: { key: 'appstore', label: 'App Store', category: 'portfolio', color: '#0D96F6', icon: '🍎', template: '{h}' },
  googleplay: { key: 'googleplay', label: 'Google Play', category: 'portfolio', color: '#01875F', icon: '🤖', template: '{h}' },

  email: { key: 'email', label: 'Email', category: 'contact', color: '#EA4335', icon: '✉️', template: 'mailto:{h}' },
  whatsapp: { key: 'whatsapp', label: 'WhatsApp', category: 'contact', color: '#25D366', icon: '💬', template: 'https://wa.me/{h}' },
  telegram: { key: 'telegram', label: 'Telegram', category: 'contact', color: '#26A5E4', icon: '📨', template: 'https://t.me/{h}' },
  phone: { key: 'phone', label: 'Phone', category: 'contact', color: '#34B7F1', icon: '📞', template: 'tel:{h}' },
}

const CUSTOM_FALLBACK: PlatformDef = {
  key: 'custom', label: 'Custom', category: 'custom', color: '#888888', icon: '🔗', template: '{h}',
}

export function getPlatform(key: string): PlatformDef {
  return platforms[key] ?? CUSTOM_FALLBACK
}

function ensureProtocol(value: string): string {
  if (/^https?:\/\//i.test(value)) return value
  return `https://${value}`
}

export function buildPlatformUrl(key: string, value: string): string {
  const v = value.trim()
  switch (key) {
    case 'email':
      return `mailto:${v}`
    case 'phone':
      return `tel:${v}`
    case 'whatsapp':
      // wa.me expects digits only (no leading "+"); strip all non-digits.
      return `https://wa.me/${v.replace(/[^\d]/g, '')}`
    case 'website':
    case 'notion':
    case 'figma':
    case 'appstore':
    case 'googleplay':
    case 'custom':
      return ensureProtocol(v)
    default: {
      const def = getPlatform(key)
      return def.template.replace('{h}', v.replace(/^@/, ''))
    }
  }
}
