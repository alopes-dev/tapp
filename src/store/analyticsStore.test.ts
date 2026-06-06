import { useAnalyticsStore } from './analyticsStore'

beforeEach(() => {
  useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
})

describe('analyticsStore', () => {
  it('records a profile view with a timestamp', () => {
    useAnalyticsStore.getState().recordView('2026-06-06T10:00:00.000Z')
    const s = useAnalyticsStore.getState()
    expect(s.profileViews).toBe(1)
    expect(s.lastViewedAt).toBe('2026-06-06T10:00:00.000Z')
  })
  it('records link clicks per link id', () => {
    useAnalyticsStore.getState().recordLinkClick('l1')
    useAnalyticsStore.getState().recordLinkClick('l1')
    useAnalyticsStore.getState().recordLinkClick('l2')
    expect(useAnalyticsStore.getState().linkClicks).toEqual({ l1: 2, l2: 1 })
  })
  it('returns the top link id by clicks', () => {
    useAnalyticsStore.getState().recordLinkClick('l1')
    useAnalyticsStore.getState().recordLinkClick('l2')
    useAnalyticsStore.getState().recordLinkClick('l2')
    expect(useAnalyticsStore.getState().topLinkId()).toBe('l2')
  })
  it('returns null top link when there are no clicks', () => {
    expect(useAnalyticsStore.getState().topLinkId()).toBeNull()
  })
})
