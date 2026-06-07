export const WEB_BASE = 'https://linkwallet.app'

export function buildProfileUrl(username: string): string {
  return `wallet://u/${username}`
}

export function buildWebProfileUrl(username: string): string {
  return `${WEB_BASE}/u/${username}`
}

export function parseProfileUrl(url: string): string | null {
  const match = (url ?? '').match(/u\/([A-Za-z0-9_.]+)\/?$/)
  return match ? match[1] : null
}
