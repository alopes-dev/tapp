import { create } from 'zustand'

type AnalyticsState = {
  profileViews: number
  lastViewedAt: string | null
  linkClicks: Record<string, number>
  recordView: (isoTimestamp: string) => void
  recordLinkClick: (linkId: string) => void
  topLinkId: () => string | null
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  profileViews: 0,
  lastViewedAt: null,
  linkClicks: {},
  recordView: (isoTimestamp) =>
    set((s) => ({ profileViews: s.profileViews + 1, lastViewedAt: isoTimestamp })),
  recordLinkClick: (linkId) =>
    set((s) => ({ linkClicks: { ...s.linkClicks, [linkId]: (s.linkClicks[linkId] ?? 0) + 1 } })),
  topLinkId: () => {
    const entries = Object.entries(get().linkClicks)
    if (entries.length === 0) return null
    return entries.sort((a, b) => b[1] - a[1])[0][0]
  },
}))
