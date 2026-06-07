import React from 'react'
import { render } from '@testing-library/react-native'

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }))

import Analytics from './analytics'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { useLinksStore } from '../../store/linksStore'

describe('Analytics screen', () => {
  beforeEach(() => {
    useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
    useLinksStore.setState({ links: [], sections: [] })
  })

  it('shows an empty state when there is no activity', () => {
    const { getByText } = render(<Analytics />)
    expect(getByText(/No activity yet/i)).toBeTruthy()
  })

  it('shows total views, top link label, and per-link clicks', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const id = useLinksStore.getState().links[0].id
    useAnalyticsStore.setState({
      profileViews: 42,
      lastViewedAt: '2026-06-06T10:00:00.000Z',
      linkClicks: { [id]: 7 },
    })
    const { getByText, getAllByText } = render(<Analytics />)
    expect(getByText('42')).toBeTruthy()           // total views
    expect(getAllByText('Instagram').length).toBeGreaterThan(0) // top link + breakdown row
    expect(getAllByText('7').length).toBeGreaterThan(0) // click count (also appears in total taps)
  })
})
