# Link Wallet — Phase 4: Profile Editor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Let the user edit every profile field inline — name, bio, status, tags, avatar (image picker), theme, accent color, avatar shape — with a live preview card that updates as they edit.

**Architecture:** Extract a reusable `ProfileCard` (used by Home now, the editor preview, and the public profile later). A `profile/edit` screen edits the store directly (inline editing → live preview is automatic, since the preview reads the store). Theme/accent changes re-theme the whole app live (root layout already reads `profile.theme/accentColor`). Avatar via `expo-image-picker`.

**Tech Stack:** Expo SDK 54, expo-router 6, expo-image-picker, Zustand.

**Spec:** §8.4 (Profile Editor), §3 (themes/accent). Store actions exist: `updateProfile, setStatus, setTheme, setAccentColor, setAvatarShape`.

**Conventions:** `npx jest <path>`, `npx tsc --noEmit`; mock `expo-router` per prior plans.

---

## File Structure

```
src/components/
  ProfileCard.tsx        (CREATE) reusable profile card (avatar/name/@user/bio/tags/status)
src/app/
  (tabs)/index.tsx       (MODIFY) use ProfileCard; tap → /profile/edit
  (tabs)/settings.tsx    (MODIFY) real settings: "Edit profile" entry
  profile/
    edit.tsx             (CREATE) inline editor + live preview + pickers + avatar
```

---

## Task 1: ProfileCard component (+ refactor Home)

**Files:** Create `src/components/ProfileCard.tsx`; Test `src/components/ProfileCard.test.tsx`; Modify `src/app/(tabs)/index.tsx`.

- [ ] **Step 1: Failing test `src/components/ProfileCard.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { ProfileCard } from './ProfileCard'
import { Profile } from '../types'

const profile: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO at Orbix', avatar: '',
  tags: ['design', 'product'], status: 'open', theme: 'light', accentColor: '#C5F24A',
  avatarShape: 'circle', pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

describe('ProfileCard', () => {
  it('renders name, username, bio, tags, and status', () => {
    const { getByText } = render(<ProfileCard profile={profile} />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('@robertfox')).toBeTruthy()
    expect(getByText('CEO at Orbix')).toBeTruthy()
    expect(getByText('#design')).toBeTruthy()
    expect(getByText('Open to work')).toBeTruthy()
  })
  it('fires onPress when provided', () => {
    const onPress = jest.fn()
    const { getByText } = render(<ProfileCard profile={profile} onPress={onPress} />)
    fireEvent.press(getByText('Robert Fox'))
    expect(onPress).toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/ProfileCard.tsx`**

```tsx
import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Profile } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'
import { Avatar } from './Avatar'
import { TagChip } from './TagChip'
import { StatusBadge } from './StatusBadge'

export function ProfileCard({ profile, onPress }: { profile: Profile; onPress?: () => void }) {
  const t = useTheme()
  const body = (
    <>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 18, color: t.textPrimary }}>
            {profile.name}
          </Text>
          <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 12, color: t.textSecondary }}>
            @{profile.username}
          </Text>
        </View>
        <Avatar uri={profile.avatar || undefined} name={profile.name} size={56} shape={profile.avatarShape} />
      </View>
      {profile.bio ? (
        <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 13, color: t.textSecondary, marginTop: 8 }}>
          {profile.bio}
        </Text>
      ) : null}
      {profile.tags.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
          {profile.tags.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </View>
      ) : null}
      <View style={{ marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: t.border }}>
        <StatusBadge status={profile.status} />
      </View>
    </>
  )
  if (onPress) {
    return (
      <Card>
        <Pressable onPress={onPress} accessibilityRole="button">
          {body}
        </Pressable>
      </Card>
    )
  }
  return <Card>{body}</Card>
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests).**

- [ ] **Step 5: Refactor Home to use ProfileCard.** In `src/app/(tabs)/index.tsx`: add `import { ProfileCard } from '../../components/ProfileCard'`, remove the now-unused `Avatar`, `TagChip`, `StatusBadge` imports (if not used elsewhere in the file — they are not), and replace the entire `{/* profile card */}<Card>...</Card>` block with:

```tsx
          {/* profile card */}
          <View style={{ marginBottom: 14 }}>
            <ProfileCard profile={profile} onPress={() => router.push('/profile/edit')} />
          </View>
```

- [ ] **Step 6: Run the home test (`npx jest "src/app/(tabs)/index.test.tsx"`), confirm still PASS** (the profile name/username/status assertions still hold via ProfileCard). Run `npx tsc --noEmit` — clean.

- [ ] **Step 7: Commit**

```bash
git add src/components/ProfileCard.tsx src/components/ProfileCard.test.tsx "src/app/(tabs)/index.tsx"
git commit -m "feat: extract ProfileCard and use it on home"
```

---

## Task 2: Profile editor screen

**Files:** Create `src/app/profile/edit.tsx`; Test `src/app/profile/edit.test.tsx`.

Inline editing: each control updates the store immediately, so the live preview (a `ProfileCard` reading the store) updates as you edit.

- [ ] **Step 1: Failing test `src/app/profile/edit.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

jest.mock('expo-router', () => ({ useRouter: () => ({ back: jest.fn(), push: jest.fn() }) }))
const mockLaunch = jest.fn(() =>
  Promise.resolve({ canceled: false, assets: [{ uri: 'file://new-avatar.jpg' }] })
)
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: (...a: any[]) => mockLaunch(...a),
  requestMediaLibraryPermissionsAsync: () => Promise.resolve({ granted: true }),
  MediaTypeOptions: { Images: 'Images' },
}))

import EditProfile from './edit'
import { useProfileStore } from '../../store/profileStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Profile editor', () => {
  beforeEach(() => {
    mockLaunch.mockClear()
    useProfileStore.setState({ profile: { ...sample } })
  })

  it('edits the name inline', () => {
    const { getByDisplayValue } = render(<EditProfile />)
    fireEvent.changeText(getByDisplayValue('Robert Fox'), 'Bob Fox')
    expect(useProfileStore.getState().profile?.name).toBe('Bob Fox')
  })

  it('changes the theme', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Dark'))
    expect(useProfileStore.getState().profile?.theme).toBe('dark')
  })

  it('changes the accent color', () => {
    const { getByTestId } = render(<EditProfile />)
    fireEvent.press(getByTestId('accent-#FF6B6B'))
    expect(useProfileStore.getState().profile?.accentColor).toBe('#FF6B6B')
  })

  it('changes the avatar shape', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Square'))
    expect(useProfileStore.getState().profile?.avatarShape).toBe('square')
  })

  it('changes the status', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Freelance'))
    expect(useProfileStore.getState().profile?.status).toBe('freelance')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/profile/edit.tsx`**

```tsx
import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { TagChip } from '../../components/TagChip'
import { ProfileCard } from '../../components/ProfileCard'
import { useProfileStore } from '../../store/profileStore'
import { ThemeName, AvatarShape, ProfileStatus } from '../../types'

const THEMES: { key: ThemeName; label: string }[] = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'glass', label: 'Glass' },
  { key: 'minimal', label: 'Minimal' },
]
const SHAPES: { key: AvatarShape; label: string }[] = [
  { key: 'circle', label: 'Circle' },
  { key: 'square', label: 'Square' },
  { key: 'rounded', label: 'Rounded' },
]
const STATUSES: { key: ProfileStatus; label: string }[] = [
  { key: 'open', label: 'Open to work' },
  { key: 'freelance', label: 'Freelance' },
  { key: 'unavailable', label: 'Not available' },
]
const ACCENTS = ['#C5F24A', '#FF6B6B', '#5C9DFF', '#FFB23E', '#B57BFF', '#34D399']

function Chip({ label, active, onPress, testID }: { label: string; active: boolean; onPress: () => void; testID?: string }) {
  return <TagChip label={label} selected={active} onPress={onPress} />
}

export default function EditProfile() {
  const t = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const setStatus = useProfileStore((s) => s.setStatus)
  const setTheme = useProfileStore((s) => s.setTheme)
  const setAccentColor = useProfileStore((s) => s.setAccentColor)
  const setAvatarShape = useProfileStore((s) => s.setAvatarShape)

  if (!profile) return null

  const toggleTag = (tag: string) => {
    const has = profile.tags.includes(tag)
    updateProfile({ tags: has ? profile.tags.filter((x) => x !== tag) : [...profile.tags, tag] })
  }

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!perm.granted) return
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    })
    if (!result.canceled && result.assets && result.assets[0]) {
      updateProfile({ avatar: result.assets[0].uri })
    }
  }

  const sectionTitle = (s: string) => (
    <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8, marginTop: 4 }}>
      {s}
    </Text>
  )

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Edit profile</Text>
          </View>

          {/* live preview */}
          <View style={{ marginBottom: 16 }}>
            <ProfileCard profile={profile} />
          </View>

          <Card>
            <Pressable onPress={pickAvatar} style={{ marginBottom: 8 }}>
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.accent }}>
                Change avatar
              </Text>
            </Pressable>
            <TextField label="Name" value={profile.name} onChangeText={(v) => updateProfile({ name: v })} />
            <TextField
              label="Bio"
              value={profile.bio}
              multiline
              onChangeText={(v) => updateProfile({ bio: v })}
            />

            {sectionTitle('Status')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {STATUSES.map((s) => (
                <Chip key={s.key} label={s.label} active={profile.status === s.key} onPress={() => setStatus(s.key)} />
              ))}
            </View>

            {sectionTitle('Skills')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['design', 'dev', 'marketing', 'product', 'photography', 'writing'].map((tag) => (
                <Chip key={tag} label={tag} active={profile.tags.includes(tag)} onPress={() => toggleTag(tag)} />
              ))}
            </View>

            {sectionTitle('Theme')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {THEMES.map((th) => (
                <Chip key={th.key} label={th.label} active={profile.theme === th.key} onPress={() => setTheme(th.key)} />
              ))}
            </View>

            {sectionTitle('Accent color')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
              {ACCENTS.map((c) => (
                <Pressable
                  key={c}
                  testID={`accent-${c}`}
                  onPress={() => setAccentColor(c)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: c,
                    marginRight: 10,
                    marginBottom: 8,
                    borderWidth: profile.accentColor === c ? 3 : 0,
                    borderColor: t.textPrimary,
                  }}
                />
              ))}
            </View>

            {sectionTitle('Avatar shape')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {SHAPES.map((sh) => (
                <Chip
                  key={sh.key}
                  label={sh.label}
                  active={profile.avatarShape === sh.key}
                  onPress={() => setAvatarShape(sh.key)}
                />
              ))}
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

> The `Chip` wrapper exists only to keep call sites terse; it delegates to `TagChip`. The `testID`/`active` parameters map to TagChip's `selected`.

- [ ] **Step 4: Run, confirm PASS (5 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/app/profile/edit.tsx src/app/profile/edit.test.tsx
git commit -m "feat: add profile editor with live preview, theme/accent/shape, avatar"
```

---

## Task 3: Settings tab entry

**Files:** Modify `src/app/(tabs)/settings.tsx`; Test `src/app/(tabs)/settings.test.tsx`.

- [ ] **Step 1: Failing test `src/app/(tabs)/settings.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import Settings from './settings'

describe('Settings', () => {
  beforeEach(() => mockPush.mockClear())
  it('navigates to the profile editor', () => {
    const { getByText } = render(<Settings />)
    fireEvent.press(getByText('Edit profile'))
    expect(mockPush).toHaveBeenCalledWith('/profile/edit')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/(tabs)/settings.tsx`**

```tsx
import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'

function Row({ label, onPress }: { label: string; onPress?: () => void }) {
  const t = useTheme()
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}
    >
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 14, color: t.textPrimary }}>{label}</Text>
      <Text style={{ fontSize: 16, color: t.textSecondary }}>›</Text>
    </Pressable>
  )
}

export default function Settings() {
  const t = useTheme()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 14 }}>
            Settings
          </Text>
          <Card>
            <Row label="Edit profile" onPress={() => router.push('/profile/edit')} />
            <View style={{ height: 1, backgroundColor: t.border }} />
            <Row label="Share my wallet" onPress={() => router.push('/share')} />
          </Card>
          <Text
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary, textAlign: 'center', marginTop: 20 }}
          >
            Link Wallet · v1
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

> Note: the "Share my wallet" row routes to `/share`, which is built in Phase 6. Until then the route may not exist; that is acceptable (the link simply won't resolve if tapped before Phase 6). The test only checks "Edit profile".

- [ ] **Step 4: Run, confirm PASS; `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/settings.tsx" "src/app/(tabs)/settings.test.tsx"
git commit -m "feat: settings tab with edit-profile and share entries"
```

---

## Task 4: Verification

- [ ] **Step 1:** `npx jest` — all pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p4` — bundles; then `rm -rf /tmp/lw-p4`.

---

## Self-Review (planning)

- §8.4 edit all fields inline → Task 2 (name/bio/status/tags update store on change) ✓
- §8.4 theme picker → Task 2 THEMES → `setTheme` ✓
- §8.4 accent selector → Task 2 ACCENTS → `setAccentColor` ✓
- §8.4 avatar shape → Task 2 SHAPES → `setAvatarShape` ✓
- §8.4 live preview → Task 2 `<ProfileCard profile={profile} />` reads store, updates live; theme/accent also re-theme the app via root layout ✓
- avatar upload (deferred from onboarding) → Task 2 `pickAvatar` via expo-image-picker ✓
- entry points → Task 1 (home card tap) + Task 3 (settings) ✓
- **Deferred:** editing username (uniqueness re-check) — kept read-only this phase to avoid collision handling; noted, not a gap.
- **Type consistency:** store actions `updateProfile/setStatus/setTheme/setAccentColor/setAvatarShape` match Phase 1; `ProfileCard` prop `{ profile, onPress }` used by home + editor; route `/profile/edit` auto-discovered (no _layout change needed since not a modal).
