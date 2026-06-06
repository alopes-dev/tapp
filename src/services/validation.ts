export type ValidationResult = { valid: true } | { valid: false; error: string }

const ok: ValidationResult = { valid: true }

export function validateUrl(value: string): ValidationResult {
  const v = (value ?? '').trim()
  if (!v) return { valid: false, error: 'URL is required' }
  if (/^(mailto:|tel:)/i.test(v)) return ok
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    if (!u.hostname.includes('.')) return { valid: false, error: 'Enter a valid URL' }
    return ok
  } catch {
    return { valid: false, error: 'Enter a valid URL' }
  }
}

export function validateUsername(value: string, taken: string[]): ValidationResult {
  const v = (value ?? '').trim()
  if (v.length < 3) return { valid: false, error: 'Username must be at least 3 characters' }
  if (!/^[a-z0-9_.]+$/i.test(v)) return { valid: false, error: 'Use only letters, numbers, _ and .' }
  if (taken.some((t) => t.toLowerCase() === v.toLowerCase()))
    return { valid: false, error: 'That username is taken' }
  return ok
}
