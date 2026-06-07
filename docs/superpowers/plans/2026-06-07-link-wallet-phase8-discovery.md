# Link Wallet — Phase 8: Discovery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the Discover placeholder tab with a real feed of seeded wallets: search by username/skill, follow/save, and tap a wallet to open its public profile.

**Architecture:** `(tabs)/discover.tsx` uses `useDiscoveryStore` (`search(query)`, `follows`, `toggleFollow`) to render a searchable list. Each row reuses `Avatar`/`TagChip` and navigates to `/u/[username]`. A `WalletRow` component keeps the row focused and testable.

**Tech Stack:** Expo SDK 54, expo-router 6, Zustand. **Spec:** §8.8 (Discovery). **Conventions:** `npx jest <path>`, `npx tsc --noEmit`; mock `expo-router`.

---

## Task 1: WalletRow component

**Files:** Create `src/components/WalletRow.tsx`; Test `src/components/WalletRow.test.tsx`.

- [ ] **Step 1: Failing test `src/components/WalletRow.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { WalletRow } from './WalletRow'
import { Profile } from '../types'

const profile: Profile = {
  id: 's1', name: 'Bessie Cooper', username: 'bessie', bio: 'Designer', avatar: '',
  tags: ['design'], status: 'open', theme: 'light', accentColor: '#C5F24A',
  avatarShape: 'circle', pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

describe('WalletRow', () => {
  it('renders name and username and fires onPress', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <WalletRow profile={profile} following={false} onPress={onPress} onToggleFollow={() => {}} />
    )
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('@bessie')).toBeTruthy()
    fireEvent.press(getByText('Bessie Cooper'))
    expect(onPress).toHaveBeenCalled()
  })
  it('shows Follow / Following and fires onToggleFollow', () => {
    const onToggleFollow = jest.fn()
    const { getByText, rerender } = render(
      <WalletRow profile={profile} following={false} onPress={() => {}} onToggleFollow={onToggleFollow} />
    )
    fireEvent.press(getByText('Follow'))
    expect(onToggleFollow).toHaveBeenCalled()
    rerender(<WalletRow profile={profile} following={true} onPress={() => {}} onToggleFollow={onToggleFollow} />)
    expect(getByText('Following')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/WalletRow.tsx`**

```tsx
import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Profile } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'
import { Avatar } from './Avatar'

export function WalletRow({
  profile,
  following,
  onPress,
  onToggleFollow,
}: {
  profile: Profile
  following: boolean
  onPress: () => void
  onToggleFollow: () => void
}) {
  const t = useTheme()
  return (
    <Card style={{ marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        >
          <Avatar uri={profile.avatar || undefined} name={profile.name} size={44} shape={profile.avatarShape} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
              {profile.name}
            </Text>
            <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}>
              @{profile.username}
            </Text>
          </View>
        </Pressable>
        <Pressable
          onPress={onToggleFollow}
          accessibilityRole="button"
          style={{
            backgroundColor: following ? t.border : t.buttonBg,
            borderRadius: 20,
            paddingHorizontal: 14,
            paddingVertical: 7,
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins_600SemiBold',
              fontSize: 12,
              color: following ? t.textPrimary : t.buttonText,
            }}
          >
            {following ? 'Following' : 'Follow'}
          </Text>
        </Pressable>
      </View>
    </Card>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/components/WalletRow.tsx src/components/WalletRow.test.tsx
git commit -m "feat: add WalletRow component"
```

---

## Task 2: Discover screen

**Files:** Modify `src/app/(tabs)/discover.tsx`; Test `src/app/(tabs)/discover.test.tsx`.

- [ ] **Step 1: Failing test `src/app/(tabs)/discover.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import Discover from './discover'
import { useDiscoveryStore } from '../../store/discoveryStore'

describe('Discover screen', () => {
  beforeEach(() => {
    mockPush.mockClear()
    useDiscoveryStore.setState({ follows: [] })
  })

  it('lists the seeded wallets', () => {
    const { getByText } = render(<Discover />)
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('Julie Marsh')).toBeTruthy()
    expect(getByText('Regina Vu')).toBeTruthy()
  })

  it('filters by skill tag via search', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<Discover />)
    fireEvent.changeText(getByPlaceholderText('Search by name or skill'), 'marketing')
    expect(getByText('Regina Vu')).toBeTruthy()
    expect(queryByText('Bessie Cooper')).toBeNull()
  })

  it('follows a wallet', () => {
    const { getByTestId } = render(<Discover />)
    fireEvent.press(getByTestId('follow-bessie'))
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(true)
  })

  it('opens a public profile when a wallet is tapped', () => {
    const { getByText } = render(<Discover />)
    fireEvent.press(getByText('Bessie Cooper'))
    expect(mockPush).toHaveBeenCalledWith('/u/bessie')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/(tabs)/discover.tsx`**

```tsx
import React, { useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { WalletRow } from '../../components/WalletRow'
import { EmptyState } from '../../components/EmptyState'
import { useDiscoveryStore } from '../../store/discoveryStore'

export default function Discover() {
  const t = useTheme()
  const router = useRouter()
  const search = useDiscoveryStore((s) => s.search)
  const follows = useDiscoveryStore((s) => s.follows)
  const toggleFollow = useDiscoveryStore((s) => s.toggleFollow)
  const [query, setQuery] = useState('')

  const results = search(query)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 12 }}>
            Discover
          </Text>

          <Card style={{ marginBottom: 14 }}>
            <TextField
              label="Search"
              placeholder="Search by name or skill"
              autoCapitalize="none"
              value={query}
              onChangeText={setQuery}
            />
          </Card>

          {results.length === 0 ? (
            <Card>
              <EmptyState icon="🔎" title="No wallets found" subtitle={`Nothing matches "${query}"`} />
            </Card>
          ) : (
            results.map((w) => (
              <View key={w.profile.id}>
                {/* testID hook for the follow button */}
                <FollowableRow
                  username={w.profile.username}
                  following={follows.includes(w.profile.username)}
                  onPress={() => router.push(`/u/${w.profile.username}`)}
                  onToggleFollow={() => toggleFollow(w.profile.username)}
                  profile={w.profile}
                />
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

// Small wrapper that adds a stable testID to the follow control via WalletRow.
import { Profile } from '../../types'
function FollowableRow({
  profile,
  username,
  following,
  onPress,
  onToggleFollow,
}: {
  profile: Profile
  username: string
  following: boolean
  onPress: () => void
  onToggleFollow: () => void
}) {
  return (
    <View testID={`wallet-${username}`}>
      <WalletRowWithTestID
        profile={profile}
        following={following}
        onPress={onPress}
        onToggleFollow={onToggleFollow}
        followTestID={`follow-${username}`}
      />
    </View>
  )
}
```

> The test presses `getByTestId('follow-bessie')`. `WalletRow` does not expose a follow testID. To avoid changing `WalletRow`'s public API, instead **modify `WalletRow` to accept an optional `followTestID` prop** and use a single component. Replace the over-engineered wrappers above with the simpler approach in Step 3b.

- [ ] **Step 3b: Use the simpler approach — add an optional `followTestID` to `WalletRow`, and render it directly in Discover.**

First, update `src/components/WalletRow.tsx`: add `followTestID?: string` to the props type and put `testID={followTestID}` on the Follow `Pressable`. (Keep everything else identical.)

```tsx
export function WalletRow({
  profile,
  following,
  onPress,
  onToggleFollow,
  followTestID,
}: {
  profile: Profile
  following: boolean
  onPress: () => void
  onToggleFollow: () => void
  followTestID?: string
}) {
  // ...unchanged... add testID={followTestID} on the Follow Pressable:
  //   <Pressable testID={followTestID} onPress={onToggleFollow} ...>
}
```

Then replace the whole `src/app/(tabs)/discover.tsx` body's results map and remove the `FollowableRow`/`WalletRowWithTestID` helpers — final file:

```tsx
import React, { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { WalletRow } from '../../components/WalletRow'
import { EmptyState } from '../../components/EmptyState'
import { useDiscoveryStore } from '../../store/discoveryStore'

export default function Discover() {
  const t = useTheme()
  const router = useRouter()
  const search = useDiscoveryStore((s) => s.search)
  const follows = useDiscoveryStore((s) => s.follows)
  const toggleFollow = useDiscoveryStore((s) => s.toggleFollow)
  const [query, setQuery] = useState('')

  const results = search(query)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 12 }}>
            Discover
          </Text>

          <Card style={{ marginBottom: 14 }}>
            <TextField
              label="Search"
              placeholder="Search by name or skill"
              autoCapitalize="none"
              value={query}
              onChangeText={setQuery}
            />
          </Card>

          {results.length === 0 ? (
            <Card>
              <EmptyState icon="🔎" title="No wallets found" subtitle={`Nothing matches "${query}"`} />
            </Card>
          ) : (
            results.map((w) => (
              <WalletRow
                key={w.profile.id}
                profile={w.profile}
                following={follows.includes(w.profile.username)}
                onPress={() => router.push(`/u/${w.profile.username}`)}
                onToggleFollow={() => toggleFollow(w.profile.username)}
                followTestID={`follow-${w.profile.username}`}
              />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (4 tests); `npx tsc --noEmit` clean.** (`router.push('/u/${username}')` may need an `as any` cast under typed routes — apply it if tsc flags it.)

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/discover.tsx" "src/app/(tabs)/discover.test.tsx" src/components/WalletRow.tsx
git commit -m "feat: add discovery feed with search and follow"
```

---

## Task 3: Verification

- [ ] **Step 1:** `npx jest` — all pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p8` — bundles; then `rm -rf /tmp/lw-p8`.

---

## Self-Review (planning)

- §8.8 list of public wallets → `discoverySeed` via `search('')` ✓
- §8.8 search by username/skill → `search(query)` (matches name/username/tags) ✓
- §8.8 follow/save (local) → `toggleFollow` + `follows` ✓
- tapping a wallet → `/u/[username]` (Phase 5 public profile) ✓
- empty state for no matches ✓
- **Type consistency:** `WalletRow` props (incl. optional `followTestID`); `useDiscoveryStore.search/follows/toggleFollow` match Phase 1; seed usernames `bessie/julie/regina`. Note for implementer: implement the **Step 3b simpler approach**; ignore the Step 3 wrapper sketch (it is shown only to explain why the testID was moved into WalletRow).
