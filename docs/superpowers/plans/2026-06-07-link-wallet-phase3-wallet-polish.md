# Link Wallet — Phase 3: My Wallet Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Make the My Wallet home fully functional — pinned link, links grouped by category section, edit/delete/pin per link, and drag-to-reorder.

**Architecture:** New routes `link/[id]` (edit) and `link/reorder` (drag list) on the root stack; the home screen groups active links by category and surfaces a pinned card and per-row actions. All behavior uses existing store actions (`updateLink`, `deleteLink`, `setPinnedLink`, `reorder`, `toggleActive`). Drag uses `react-native-draggable-flatlist` (needs `GestureHandlerRootView` at the root).

**Tech Stack:** Expo SDK 54, expo-router 6, react-native-draggable-flatlist 4, react-native-gesture-handler, Zustand.

**Spec:** §8.2 (My Wallet), §8.3 (edit/delete). **Conventions:** `npx jest <path>`, `npx tsc --noEmit`; mock `expo-router` per the Phase 2 plan's convention (add `useLocalSearchParams` where needed).

---

## File Structure (this phase)

```
src/app/
  _layout.tsx            (MODIFY) wrap in GestureHandlerRootView; register link/[id], link/reorder
  (tabs)/index.tsx       (MODIFY) pinned card + category sections + per-row ⋮ + reorder button
  link/
    [id].tsx             (CREATE) edit link: label/url, pin toggle, delete
    reorder.tsx          (CREATE) drag-to-reorder active links
src/components/
  LinkRow.tsx            (CREATE) one link row: icon, label, url, taps, optional ⋮ action
  SectionHeader.tsx      (CREATE) small category header
```

---

## Task 1: Root layout — GestureHandlerRootView + link routes

**Files:** Modify `src/app/_layout.tsx`.

- [ ] **Step 1: Wrap the tree in `GestureHandlerRootView` and register the new routes.** Replace the `return (...)` block of `RootLayout` so it reads:

```tsx
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider theme={profile?.theme} accentColor={profile?.accentColor}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="link/add" options={{ presentation: 'modal' }} />
          <Stack.Screen name="link/[id]" options={{ presentation: 'modal' }} />
          <Stack.Screen name="link/reorder" options={{ presentation: 'modal' }} />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  )
```

Add the import at the top: `import { GestureHandlerRootView } from 'react-native-gesture-handler'`

- [ ] **Step 2: Type-check.** Run `npx tsc --noEmit` — Expected: clean.

- [ ] **Step 3: Commit**

```bash
git add src/app/_layout.tsx
git commit -m "feat: wrap app in GestureHandlerRootView and register link routes"
```

---

## Task 2: LinkRow + SectionHeader components

**Files:** Create `src/components/LinkRow.tsx`, `src/components/SectionHeader.tsx`; Test `src/components/LinkRow.test.tsx`.

- [ ] **Step 1: Failing test `src/components/LinkRow.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { LinkRow } from './LinkRow'
import { Link } from '../types'

const link: Link = {
  id: 'l1', category: 'social', platform: 'instagram', label: 'Instagram',
  url: 'https://instagram.com/x', icon: 'instagram', active: true, clicks: 3, order: 0, section: null,
}

describe('LinkRow', () => {
  it('renders label, url and click count', () => {
    const { getByText } = render(<LinkRow link={link} onPress={() => {}} />)
    expect(getByText('Instagram')).toBeTruthy()
    expect(getByText('https://instagram.com/x')).toBeTruthy()
    expect(getByText('3 taps')).toBeTruthy()
  })
  it('fires onPress (body) and onAction (⋮) separately', () => {
    const onPress = jest.fn()
    const onAction = jest.fn()
    const { getByText, getByTestId } = render(
      <LinkRow link={link} onPress={onPress} onAction={onAction} />
    )
    fireEvent.press(getByText('Instagram'))
    expect(onPress).toHaveBeenCalledTimes(1)
    fireEvent.press(getByTestId('link-action-l1'))
    expect(onAction).toHaveBeenCalledTimes(1)
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/LinkRow.tsx`**

```tsx
import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Link } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { PlatformIcon } from './PlatformIcon'

export function LinkRow({
  link,
  onPress,
  onAction,
}: {
  link: Link
  onPress: () => void
  onAction?: () => void
}) {
  const t = useTheme()
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}>
      <Pressable
        onPress={onPress}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        accessibilityRole="button"
      >
        <PlatformIcon platform={link.platform} size={38} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
            {link.label}
          </Text>
          <Text
            numberOfLines={1}
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}
          >
            {link.url}
          </Text>
        </View>
      </Pressable>
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: t.textSecondary, marginRight: 8 }}>
        {link.clicks} taps
      </Text>
      {onAction ? (
        <Pressable
          testID={`link-action-${link.id}`}
          onPress={onAction}
          accessibilityRole="button"
          hitSlop={8}
          style={{ paddingHorizontal: 4 }}
        >
          <Text style={{ fontSize: 18, color: t.textSecondary }}>⋮</Text>
        </Pressable>
      ) : null}
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests).**

- [ ] **Step 5: Implement `src/components/SectionHeader.tsx`** (no separate test — exercised by Home test)

```tsx
import React from 'react'
import { Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export function SectionHeader({ title }: { title: string }) {
  const t = useTheme()
  return (
    <Text
      style={{
        fontFamily: 'Poppins_600SemiBold',
        fontSize: 12,
        color: t.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginTop: 12,
        marginBottom: 6,
      }}
    >
      {title}
    </Text>
  )
}
```

- [ ] **Step 6: `npx tsc --noEmit` clean. Commit**

```bash
git add src/components/LinkRow.tsx src/components/LinkRow.test.tsx src/components/SectionHeader.tsx
git commit -m "feat: add LinkRow and SectionHeader components"
```

---

## Task 3: Link edit screen (edit / pin / delete)

**Files:** Create `src/app/link/[id].tsx`; Test `src/app/link/[id].test.tsx`.

- [ ] **Step 1: Failing test `src/app/link/[id].test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: jest.fn(), replace: jest.fn() }),
  useLocalSearchParams: () => ({ id: 'l1' }),
}))

import EditLink from './[id]'
import { useLinksStore } from '../../store/linksStore'
import { useProfileStore } from '../../store/profileStore'

function seedLink() {
  useLinksStore.setState({ links: [], sections: [] })
  useLinksStore.getState().addLink({
    category: 'social', platform: 'instagram', label: 'Instagram',
    url: 'https://instagram.com/old', icon: 'instagram', section: null,
  })
  // force its id to 'l1' for the route param
  const created = useLinksStore.getState().links[0]
  useLinksStore.setState({ links: [{ ...created, id: 'l1' }] })
}

describe('Edit link', () => {
  beforeEach(() => {
    mockBack.mockClear()
    seedLink()
    useProfileStore.setState({ profile: null })
  })

  it('saves edits to label and url, then navigates back', () => {
    const { getByText, getByDisplayValue } = render(<EditLink />)
    fireEvent.changeText(getByDisplayValue('Instagram'), 'My IG')
    fireEvent.changeText(getByDisplayValue('https://instagram.com/old'), 'https://instagram.com/new')
    fireEvent.press(getByText('Save'))
    const link = useLinksStore.getState().links[0]
    expect(link.label).toBe('My IG')
    expect(link.url).toBe('https://instagram.com/new')
    expect(mockBack).toHaveBeenCalled()
  })

  it('deletes the link and navigates back', () => {
    const { getByText } = render(<EditLink />)
    fireEvent.press(getByText('Delete link'))
    expect(useLinksStore.getState().links).toHaveLength(0)
    expect(mockBack).toHaveBeenCalled()
  })

  it('pins the link via setPinnedLink when a profile exists', () => {
    useProfileStore.setState({
      profile: {
        id: 'p', name: 'R', username: 'r', bio: '', avatar: '', tags: [], status: 'open',
        theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    })
    const { getByText } = render(<EditLink />)
    fireEvent.press(getByText('Pin to top'))
    expect(useProfileStore.getState().profile?.pinnedLinkId).toBe('l1')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/link/[id].tsx`**

```tsx
import React, { useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { useProfileStore } from '../../store/profileStore'
import { validateUrl } from '../../services/validation'

export default function EditLink() {
  const t = useTheme()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const link = useLinksStore((s) => s.links.find((l) => l.id === id))
  const updateLink = useLinksStore((s) => s.updateLink)
  const deleteLink = useLinksStore((s) => s.deleteLink)
  const profile = useProfileStore((s) => s.profile)
  const setPinnedLink = useProfileStore((s) => s.setPinnedLink)

  const [label, setLabel] = useState(link?.label ?? '')
  const [url, setUrl] = useState(link?.url ?? '')
  const [error, setError] = useState<string | undefined>(undefined)

  if (!link) {
    return (
      <View style={{ flex: 1, backgroundColor: t.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: 'Poppins_500Medium', color: t.textSecondary }}>Link not found</Text>
      </View>
    )
  }

  const isPinned = profile?.pinnedLinkId === link.id

  const onSave = () => {
    if (!label.trim()) return
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    updateLink(link.id, { label: label.trim(), url: url.trim() })
    router.back()
  }

  const onDelete = () => {
    if (profile?.pinnedLinkId === link.id) setPinnedLink(null)
    deleteLink(link.id)
    router.back()
  }

  const onTogglePin = () => {
    if (!profile) return
    setPinnedLink(isPinned ? null : link.id)
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Edit link</Text>
          </View>

          <Card style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
              <PlatformIcon platform={link.platform} size={40} />
              <Text
                style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary, marginLeft: 10 }}
              >
                {link.label}
              </Text>
            </View>
            <TextField label="Label" value={label} onChangeText={setLabel} />
            <TextField
              label="URL"
              value={url}
              autoCapitalize="none"
              onChangeText={(v) => {
                setUrl(v)
                if (error) setError(undefined)
              }}
              error={error}
            />
            <PillButton label="Save" onPress={onSave} disabled={!label.trim()} />
          </Card>

          <Card style={{ marginBottom: 14 }}>
            <Pressable
              onPress={onTogglePin}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                {isPinned ? 'Unpin from top' : 'Pin to top'}
              </Text>
              <Text style={{ fontSize: 18 }}>{isPinned ? '📌' : '📍'}</Text>
            </Pressable>
          </Card>

          <PillButton label="Delete link" onPress={onDelete} style={{ backgroundColor: t.danger }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (3 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/link/[id].tsx" "src/app/link/[id].test.tsx"
git commit -m "feat: add link edit screen with pin and delete"
```

---

## Task 4: Reorder screen (drag-to-reorder)

**Files:** Create `src/app/link/reorder.tsx`; Test `src/app/link/reorder.test.tsx`.

The test mocks `react-native-draggable-flatlist` with a simple list that exposes a button to trigger `onDragEnd`, so we can verify the screen calls `reorder` with the new id order.

- [ ] **Step 1: Failing test `src/app/link/reorder.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack }) }))

// Mock DraggableFlatList: render items + a button that simulates dragging to a reversed order.
jest.mock('react-native-draggable-flatlist', () => {
  const React = require('react')
  const { View, Text, Pressable } = require('react-native')
  return {
    __esModule: true,
    default: ({ data, renderItem, onDragEnd, keyExtractor }: any) => (
      <View>
        {data.map((item: any, index: number) => (
          <View key={keyExtractor(item, index)}>
            {renderItem({ item, drag: () => {}, isActive: false, getIndex: () => index })}
          </View>
        ))}
        <Pressable testID="simulate-reorder" onPress={() => onDragEnd({ data: [...data].reverse() })}>
          <Text>simulate</Text>
        </Pressable>
      </View>
    ),
  }
})

import Reorder from './reorder'
import { useLinksStore } from '../../store/linksStore'

describe('Reorder links', () => {
  beforeEach(() => {
    mockBack.mockClear()
    useLinksStore.setState({ links: [], sections: [] })
    const add = useLinksStore.getState().addLink
    add({ category: 'social', platform: 'instagram', label: 'A', url: 'https://a.com', icon: 'instagram', section: null })
    add({ category: 'social', platform: 'github', label: 'B', url: 'https://b.com', icon: 'github', section: null })
  })

  it('reorders links when the drag ends', () => {
    const before = useLinksStore.getState().links.map((l) => l.label)
    expect(before).toEqual(['A', 'B'])
    const { getByTestId } = render(<Reorder />)
    fireEvent.press(getByTestId('simulate-reorder'))
    const after = useLinksStore.getState().links.map((l) => l.label)
    expect(after).toEqual(['B', 'A'])
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/link/reorder.tsx`**

```tsx
import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import DraggableFlatList from 'react-native-draggable-flatlist'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { Link } from '../../types'

export default function Reorder() {
  const t = useTheme()
  const router = useRouter()
  const links = useLinksStore((s) => s.links)
  const reorder = useLinksStore((s) => s.reorder)
  const data = [...links].sort((a, b) => a.order - b.order)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 16,
          }}
        >
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>
            Reorder links
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>Done</Text>
          </Pressable>
        </View>
        <DraggableFlatList
          data={data}
          keyExtractor={(item: Link) => item.id}
          onDragEnd={({ data: next }: { data: Link[] }) => reorder(next.map((l) => l.id))}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item, drag, isActive }: { item: Link; drag: () => void; isActive: boolean }) => (
            <Pressable
              onLongPress={drag}
              delayLongPress={150}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: isActive ? t.border : t.surface,
                borderRadius: 16,
                padding: 12,
                marginBottom: 8,
              }}
            >
              <PlatformIcon platform={item.platform} size={34} />
              <Text
                style={{ flex: 1, fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary, marginLeft: 12 }}
              >
                {item.label}
              </Text>
              <Text style={{ fontSize: 18, color: t.textSecondary }}>≡</Text>
            </Pressable>
          )}
        />
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (1 test); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/link/reorder.tsx" "src/app/link/reorder.test.tsx"
git commit -m "feat: add drag-to-reorder screen"
```

---

## Task 5: Home — pinned card, sections, row actions, reorder entry

**Files:** Modify `src/app/(tabs)/index.tsx`; Test `src/app/(tabs)/index.test.tsx` (extend).

- [ ] **Step 1: Extend the test** — add these cases to the existing `describe('My Wallet home', ...)` in `src/app/(tabs)/index.test.tsx` (keep existing tests; add the import of `useProfileStore` if not present — it is):

```tsx
  it('groups links under category section headers', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    useLinksStore.getState().addLink({
      category: 'contact', platform: 'email', label: 'Email',
      url: 'mailto:a@b.com', icon: 'email', section: null,
    })
    const { getByText } = render(<Home />)
    expect(getByText('SOCIAL')).toBeTruthy()
    expect(getByText('CONTACT')).toBeTruthy()
  })

  it('shows a pinned link card when a link is pinned', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const pinnedId = useLinksStore.getState().links[0].id
    useProfileStore.setState({ profile: { ...sample, pinnedLinkId: pinnedId } })
    const { getByText } = render(<Home />)
    expect(getByText('Pinned')).toBeTruthy()
  })

  it('opens the edit screen from a row action', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const id = useLinksStore.getState().links[0].id
    const { getByTestId } = render(<Home />)
    fireEvent.press(getByTestId(`link-action-${id}`))
    expect(mockPush).toHaveBeenCalledWith(`/link/${id}`)
  })
```

> The existing test "opens a link and increments its click counter when tapped" still applies: tapping the row body opens the URL. With `LinkRow`, the body Press triggers `onPress`. Keep that test; it should still pass because the row label is inside the body Pressable.

- [ ] **Step 2: Run the home test, confirm the NEW cases FAIL** (sections/pinned/action not implemented yet).

Run: `npx jest "src/app/(tabs)/index.test.tsx"`

- [ ] **Step 3: Replace the links section of `src/app/(tabs)/index.tsx`.** Update imports and the links-rendering block.

Replace the imports block (top of file) with:

```tsx
import React from 'react'
import { View, Text, ScrollView, Pressable, Linking } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { Avatar } from '../../components/Avatar'
import { StatusBadge } from '../../components/StatusBadge'
import { TagChip } from '../../components/TagChip'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { LinkRow } from '../../components/LinkRow'
import { SectionHeader } from '../../components/SectionHeader'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { LinkCategory, Link } from '../../types'
```

Replace the body computations (after `if (!profile) return null`) — keep `openLink`, and add grouping + pinned:

```tsx
  const activeLinks = links.filter((l) => l.active).sort((a, b) => a.order - b.order)
  const pinned = profile.pinnedLinkId ? activeLinks.find((l) => l.id === profile.pinnedLinkId) : undefined

  const openLink = (id: string, url: string) => {
    incrementClicks(id)
    Linking.openURL(url).catch(() => {})
  }

  const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact', 'custom']
  const CATEGORY_TITLE: Record<LinkCategory, string> = {
    social: 'Social', portfolio: 'Portfolio', contact: 'Contact', custom: 'Custom',
  }
  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: activeLinks.filter((l) => l.category === cat),
  })).filter((g) => g.items.length > 0)
```

Replace the `{/* links */}` block with:

```tsx
          {/* pinned */}
          {pinned ? (
            <Card style={{ marginBottom: 14, borderWidth: 1, borderColor: t.accent }}>
              <Text
                style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 12, color: t.textSecondary, marginBottom: 6 }}
              >
                Pinned
              </Text>
              <LinkRow
                link={pinned}
                onPress={() => openLink(pinned.id, pinned.url)}
                onAction={() => router.push(`/link/${pinned.id}`)}
              />
            </Card>
          ) : null}

          {/* links */}
          {activeLinks.length === 0 ? (
            <Card style={{ marginBottom: 14 }}>
              <EmptyState
                icon="🔗"
                title="No links yet"
                subtitle="Add your first link to start sharing your profile."
                ctaLabel="Add a link"
                onCtaPress={() => router.push('/link/add')}
              />
            </Card>
          ) : (
            <Card style={{ marginBottom: 14 }}>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              >
                <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary }}>
                  {activeLinks.length} active link{activeLinks.length > 1 ? 's' : ''}
                </Text>
                {activeLinks.length > 1 ? (
                  <Pressable onPress={() => router.push('/link/reorder')}>
                    <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 12, color: t.textSecondary }}>
                      Reorder
                    </Text>
                  </Pressable>
                ) : null}
              </View>
              {grouped.map((g) => (
                <View key={g.cat}>
                  <SectionHeader title={CATEGORY_TITLE[g.cat]} />
                  {g.items.map((link: Link) => (
                    <LinkRow
                      key={link.id}
                      link={link}
                      onPress={() => openLink(link.id, link.url)}
                      onAction={() => router.push(`/link/${link.id}`)}
                    />
                  ))}
                </View>
              ))}
            </Card>
          )}
```

(Keep the profile card, "Add new" card, header, and the "Upgrade now" pill exactly as they are.)

- [ ] **Step 4: Run the home test, confirm ALL PASS (existing + 3 new); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/index.tsx" "src/app/(tabs)/index.test.tsx"
git commit -m "feat: pinned link, category sections, row actions, reorder entry on home"
```

---

## Task 6: Verification

- [ ] **Step 1:** `npx jest` — all suites pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p3` — bundles with no errors; then `rm -rf /tmp/lw-p3`.

---

## Self-Review (planning)

- **§8.2 reorder** → Task 4 (drag screen) + Task 5 (entry) ✓
- **§8.2 sections** → Task 5 grouping by category ✓
- **§8.2 pinned link** → Task 5 pinned card + Task 3 pin toggle ✓
- **§8.3 edit/delete** → Task 3 ✓
- Store actions already exist & tested (`updateLink, deleteLink, reorder, setPinnedLink, toggleActive`); this phase is UI + wiring only.
- **Deferred:** per-section drag (global reorder used instead); `toggleActive` (active/hide) UI — store supports it but no UI this phase; sections as user-named groups (we group by fixed category). Noted, not gaps.
- **Type consistency:** `LinkRow` props (`link, onPress, onAction`), route `/link/${id}` and `/link/reorder` match `_layout` registrations and the dynamic file `[id].tsx`. `useLocalSearchParams<{id}>()` matches the route param.
