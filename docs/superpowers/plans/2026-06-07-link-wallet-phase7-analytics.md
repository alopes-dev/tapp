# Link Wallet — Phase 7: Analytics Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the Analytics placeholder tab with a real stats screen: total profile views, top link, last viewed, and per-link click breakdown — with a beautiful empty state.

**Architecture:** `(tabs)/analytics.tsx` reads `useAnalyticsStore` (views, lastViewedAt, linkClicks, `topLinkId()`) and resolves link ids → labels via `useLinksStore`. Pure presentation over existing state.

**Tech Stack:** Expo SDK 54, Zustand. **Spec:** §8.7 (Analytics). **Conventions:** `npx jest <path>`, `npx tsc --noEmit`.

---

## Task 1: StatCard component

**Files:** Create `src/components/StatCard.tsx`; Test `src/components/StatCard.test.tsx`.

- [ ] **Step 1: Failing test `src/components/StatCard.test.tsx`**

```tsx
import React from 'react'
import { render } from '@testing-library/react-native'
import { StatCard } from './StatCard'

describe('StatCard', () => {
  it('renders a label and value', () => {
    const { getByText } = render(<StatCard label="Profile views" value="42" />)
    expect(getByText('Profile views')).toBeTruthy()
    expect(getByText('42')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/StatCard.tsx`**

```tsx
import React from 'react'
import { Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'

export function StatCard({ label, value }: { label: string; value: string }) {
  const t = useTheme()
  return (
    <Card style={{ flex: 1 }}>
      <Text style={{ fontFamily: 'Poppins_800ExtraBold', fontSize: 28, color: t.textPrimary }}>{value}</Text>
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary, marginTop: 2 }}>
        {label}
      </Text>
    </Card>
  )
}
```

- [ ] **Step 4: Run, confirm PASS; `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/components/StatCard.tsx src/components/StatCard.test.tsx
git commit -m "feat: add StatCard component"
```

---

## Task 2: Analytics screen

**Files:** Modify `src/app/(tabs)/analytics.tsx`; Test `src/app/(tabs)/analytics.test.tsx`.

- [ ] **Step 1: Failing test `src/app/(tabs)/analytics.test.tsx`**

```tsx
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
    expect(getByText('7')).toBeTruthy()            // click count
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/(tabs)/analytics.tsx`**

```tsx
import React from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { StatCard } from '../../components/StatCard'
import { PlatformIcon } from '../../components/PlatformIcon'
import { EmptyState } from '../../components/EmptyState'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { useLinksStore } from '../../store/linksStore'

function formatDate(iso: string | null): string {
  if (!iso) return 'Never'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return 'Never'
  return d.toLocaleDateString()
}

export default function Analytics() {
  const t = useTheme()
  const profileViews = useAnalyticsStore((s) => s.profileViews)
  const lastViewedAt = useAnalyticsStore((s) => s.lastViewedAt)
  const linkClicks = useAnalyticsStore((s) => s.linkClicks)
  const topLinkId = useAnalyticsStore((s) => s.topLinkId)
  const links = useLinksStore((s) => s.links)

  const totalClicks = Object.values(linkClicks).reduce((sum, n) => sum + n, 0)
  const hasActivity = profileViews > 0 || totalClicks > 0

  const labelFor = (id: string) => links.find((l) => l.id === id)?.label ?? 'Unknown link'
  const platformFor = (id: string) => links.find((l) => l.id === id)?.platform ?? 'custom'
  const topId = topLinkId()
  const breakdown = Object.entries(linkClicks).sort((a, b) => b[1] - a[1])

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 14 }}>
            Analytics
          </Text>

          {!hasActivity ? (
            <Card>
              <EmptyState
                icon="📊"
                title="No activity yet"
                subtitle="Share your wallet — views and link taps will show up here."
              />
            </Card>
          ) : (
            <>
              <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
                <StatCard label="Profile views" value={String(profileViews)} />
                <StatCard label="Total taps" value={String(totalClicks)} />
              </View>

              <Card style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary }}>
                  Top link
                </Text>
                <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginTop: 2 }}>
                  {topId ? labelFor(topId) : '—'}
                </Text>
              </Card>

              <Card style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary }}>
                  Last viewed
                </Text>
                <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginTop: 2 }}>
                  {formatDate(lastViewedAt)}
                </Text>
              </Card>

              {breakdown.length > 0 ? (
                <Card>
                  <Text
                    style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 10 }}
                  >
                    Clicks by link
                  </Text>
                  {breakdown.map(([id, count]) => (
                    <View
                      key={id}
                      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                    >
                      <PlatformIcon platform={platformFor(id)} size={32} />
                      <Text
                        style={{ flex: 1, fontFamily: 'Poppins_500Medium', fontSize: 14, color: t.textPrimary, marginLeft: 12 }}
                      >
                        {labelFor(id)}
                      </Text>
                      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 14, color: t.textPrimary }}>
                        {count}
                      </Text>
                    </View>
                  ))}
                </Card>
              ) : null}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/analytics.tsx" "src/app/(tabs)/analytics.test.tsx"
git commit -m "feat: add analytics stats screen"
```

---

## Task 3: Verification

- [ ] **Step 1:** `npx jest` — all pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p7` — bundles; then `rm -rf /tmp/lw-p7`.

---

## Self-Review (planning)

- §8.7 total profile views → StatCard ✓; per-link clicks → breakdown ✓; top link → `topLinkId()` resolved to label ✓; last viewed → `formatDate(lastViewedAt)` ✓
- empty state → EmptyState when no views/clicks ✓
- **Type consistency:** `useAnalyticsStore` selectors (`profileViews, lastViewedAt, linkClicks, topLinkId`) match Phase 1; link label/platform resolved from `useLinksStore.links`. `gap` style is supported in RN 0.81.
