# Link Wallet — Phase 5: Public Profile View + Deep Link Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A premium public profile card reachable at `/u/[username]` (and via the `wallet://u/[username]` deep link). It resolves to the local profile or a seeded discovery wallet, lists tappable links, records a profile view, and shows a friendly "not found" for unknown usernames.

**Architecture:** A `deeplink` service builds/parses `wallet://u/<username>`. The `u/[username]` route resolves the username against the local profile (own) or `discoverySeed` (others), renders `ProfileCard` + a links list, records an analytics view on mount, and shows a "Create my own Wallet" CTA. Own-profile link taps increment click counts.

**Tech Stack:** Expo SDK 54, expo-router 6 (scheme `wallet` already set in app.json), Zustand.

**Spec:** §8.5 (Public Profile), §1 (local demo/self-preview model). Store: `useAnalyticsStore.recordView`, `useLinksStore.incrementClicks`.

**Conventions:** `npx jest <path>`, `npx tsc --noEmit`; mock `expo-router` (incl. `useLocalSearchParams`).

---

## File Structure

```
src/services/deeplink.ts       (CREATE) buildProfileUrl / parseProfileUrl
src/app/u/[username].tsx       (CREATE) public profile view
src/app/(tabs)/index.tsx       (MODIFY) header eye 👁 → preview own public profile
```

---

## Task 1: Deeplink service

**Files:** Create `src/services/deeplink.ts`; Test `src/services/deeplink.test.ts`.

- [ ] **Step 1: Failing test `src/services/deeplink.test.ts`**

```ts
import { buildProfileUrl, parseProfileUrl } from './deeplink'

describe('deeplink', () => {
  it('builds a wallet:// profile url', () => {
    expect(buildProfileUrl('robertfox')).toBe('wallet://u/robertfox')
  })
  it('parses a username out of a wallet:// url', () => {
    expect(parseProfileUrl('wallet://u/robertfox')).toBe('robertfox')
  })
  it('parses an https web fallback url', () => {
    expect(parseProfileUrl('https://linkwallet.app/u/janedoe')).toBe('janedoe')
  })
  it('returns null for a non-profile url', () => {
    expect(parseProfileUrl('wallet://settings')).toBeNull()
    expect(parseProfileUrl('not a url')).toBeNull()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/services/deeplink.ts`**

```ts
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
```

- [ ] **Step 4: Run, confirm PASS (4 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/services/deeplink.ts src/services/deeplink.test.ts
git commit -m "feat: add deeplink build/parse service"
```

---

## Task 2: Public profile screen

**Files:** Create `src/app/u/[username].tsx`; Test `src/app/u/[username].test.tsx`.

- [ ] **Step 1: Failing test `src/app/u/[username].test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockReplace = jest.fn()
let routeUsername = 'robertfox'
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, push: jest.fn(), back: jest.fn() }),
  useLocalSearchParams: () => ({ username: routeUsername }),
}))
const mockOpenURL = jest.fn((_u?: string) => Promise.resolve())
jest.mock('react-native/Libraries/Linking/Linking', () => ({
  default: { openURL: (u: string) => mockOpenURL(u) },
  openURL: (u: string) => mockOpenURL(u),
}))

import PublicProfile from './[username]'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Public profile', () => {
  beforeEach(() => {
    mockReplace.mockClear(); mockOpenURL.mockClear()
    routeUsername = 'robertfox'
    useProfileStore.setState({ profile: { ...sample } })
    useLinksStore.setState({ links: [], sections: [] })
    useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
  })

  it('renders the local profile and a Create-my-own-Wallet CTA', () => {
    const { getByText } = render(<PublicProfile />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('Create my own Wallet')).toBeTruthy()
  })

  it('records a profile view on mount for the own profile', () => {
    render(<PublicProfile />)
    expect(useAnalyticsStore.getState().profileViews).toBe(1)
  })

  it('opens a link and increments clicks for the own profile', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const { getByText } = render(<PublicProfile />)
    fireEvent.press(getByText('Instagram'))
    expect(mockOpenURL).toHaveBeenCalledWith('https://instagram.com/x')
    expect(useLinksStore.getState().links[0].clicks).toBe(1)
  })

  it('renders a seeded wallet by username', () => {
    routeUsername = 'bessie'
    useProfileStore.setState({ profile: { ...sample } }) // local is robertfox, route is bessie → seed
    const { getByText } = render(<PublicProfile />)
    expect(getByText('Bessie Cooper')).toBeTruthy()
  })

  it('shows not-found for an unknown username', () => {
    routeUsername = 'ghost'
    useProfileStore.setState({ profile: { ...sample } })
    const { getByText } = render(<PublicProfile />)
    expect(getByText(/not found/i)).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/u/[username].tsx`**

```tsx
import React, { useEffect } from 'react'
import { View, Text, ScrollView, Pressable, Linking } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { ProfileCard } from '../../components/ProfileCard'
import { LinkRow } from '../../components/LinkRow'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { discoverySeed } from '../../services/discoverySeed'
import { Link } from '../../types'

export default function PublicProfile() {
  const t = useTheme()
  const router = useRouter()
  const { username } = useLocalSearchParams<{ username: string }>()
  const localProfile = useProfileStore((s) => s.profile)
  const localLinks = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)
  const recordView = useAnalyticsStore((s) => s.recordView)

  const isOwn = !!localProfile && localProfile.username === username
  const seed = !isOwn ? discoverySeed.find((w) => w.profile.username === username) : undefined
  const profile = isOwn ? localProfile : seed?.profile
  const links: Link[] = isOwn
    ? localLinks.filter((l) => l.active).sort((a, b) => a.order - b.order)
    : (seed?.links ?? [])

  useEffect(() => {
    if (isOwn) recordView(new Date().toISOString())
  }, [isOwn, recordView])

  if (!profile) {
    return (
      <View style={{ flex: 1, backgroundColor: t.background }}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState icon="🔍" title="Wallet not found" subtitle={`No wallet for @${username}`} />
        </SafeAreaView>
      </View>
    )
  }

  const onLinkPress = (link: Link) => {
    if (isOwn) incrementClicks(link.id)
    Linking.openURL(link.url).catch(() => {})
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ marginBottom: 14 }}>
            <ProfileCard profile={profile} />
          </View>

          {links.length > 0 ? (
            <View style={{ marginBottom: 20 }}>
              {links.map((link) => (
                <View
                  key={link.id}
                  style={{
                    backgroundColor: t.surface,
                    borderRadius: 16,
                    paddingHorizontal: 12,
                    marginBottom: 8,
                  }}
                >
                  <LinkRow link={link} onPress={() => onLinkPress(link)} />
                </View>
              ))}
            </View>
          ) : null}

          <PillButton label="Create my own Wallet" variant="accent" onPress={() => router.replace('/')} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (5 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/u/[username].tsx" "src/app/u/[username].test.tsx"
git commit -m "feat: add public profile view with deep link resolution"
```

---

## Task 3: Wire home header — preview own public profile

**Files:** Modify `src/app/(tabs)/index.tsx`; Test `src/app/(tabs)/index.test.tsx` (extend).

- [ ] **Step 1: Add a test case** to the existing home describe block:

```tsx
  it('previews the public profile from the header eye', () => {
    const { getByTestId } = render(<Home />)
    fireEvent.press(getByTestId('preview-button'))
    expect(mockPush).toHaveBeenCalledWith('/u/robertfox')
  })
```

- [ ] **Step 2: Run home test, confirm the new case FAILS.**

- [ ] **Step 3: Update the header in `src/app/(tabs)/index.tsx`.** Replace the header block:

```tsx
          {/* header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <Pressable testID="preview-button" onPress={() => router.push(`/u/${profile.username}`)} hitSlop={8}>
              <Text style={{ fontSize: 18 }}>👁️</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>My Wallet</Text>
            <Pressable testID="share-button" onPress={() => router.push('/share')} hitSlop={8}>
              <Text style={{ fontSize: 18 }}>➤</Text>
            </Pressable>
          </View>
```

> The share button routes to `/share` (built in Phase 6). Until then it simply won't resolve if tapped. If `npx tsc --noEmit` flags the `/share` route as unknown (typed routes), cast it: `router.push('/share' as any)`. Apply the same `as any` cast to `/u/${profile.username}` if typed routes flags it.

- [ ] **Step 4: Run home test — all PASS; `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/index.tsx" "src/app/(tabs)/index.test.tsx"
git commit -m "feat: preview own public profile from home header"
```

---

## Task 4: Verification

- [ ] **Step 1:** `npx jest` — all pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p5` — bundles; then `rm -rf /tmp/lw-p5`.

---

## Self-Review (planning)

- §8.5 premium card → ProfileCard reuse ✓; links tappable (LinkRow → openURL) ✓; "Create my own Wallet" CTA ✓; avatar/name/bio/tags/status via ProfileCard ✓
- §8.5 deep link `wallet://u/[username]` → route `u/[username]` + `deeplink` service (scheme `wallet` set in app.json) ✓
- §8.5 not-found → EmptyState "Wallet not found" ✓
- §1 local-demo resolution: own profile or seeded wallet; own-profile taps increment clicks; view recorded for own → Task 2 ✓
- preview entry → Task 3 (header eye) ✓
- **Deferred:** real cross-device resolution (needs backend — out of V1 scope per spec §15). Seed-wallet link taps don't increment (their links aren't in the local store) — intentional.
- **Type consistency:** `useLocalSearchParams<{username}>()` matches route file `[username].tsx`; `recordView(iso)` and `incrementClicks(id)` match Phase 1 stores; `discoverySeed` entries are `{profile, links}` (SampleWallet).
