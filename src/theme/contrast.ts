// Pick a readable text colour (near-black or white) for a given background hex,
// so wallet text stays legible on any custom colour. Falls back to dark.
export function readableText(bg: string): '#0A0A0A' | '#FFFFFF' {
  const hex = (bg ?? '').replace('#', '')
  if (hex.length < 6) return '#0A0A0A'
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  if ([r, g, b].some((n) => Number.isNaN(n))) return '#0A0A0A'
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6 ? '#0A0A0A' : '#FFFFFF'
}
