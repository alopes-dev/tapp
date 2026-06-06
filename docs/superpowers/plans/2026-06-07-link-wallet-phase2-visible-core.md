# Link Wallet — Phase 2: Visible Core (Onboarding + My Wallet + Add Link) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the three screens from the reference mockup — Onboarding, My Wallet (Home), and Add Social Link — on top of the existing foundation, with the locked light + lime visual system.

**Architecture:** A small set of theme-aware reusable components in `src/components/` (Card, PillButton, TextField, Avatar, PlatformIcon, StatusBadge, TagChip, TabBar, EmptyState) composed into Expo Router screens. Screens read/write the existing Zustand stores (`useProfileStore`, `useLinksStore`) — no new state layer. Navigation: a root Stack that loads Poppins fonts + hydrates, redirects to onboarding when no profile exists, and a `(tabs)` group with a custom bottom bar + center FAB.

**Tech Stack:** Expo SDK 54, expo-router 6, React Native 0.81, Zustand, `@expo-google-fonts/poppins`, `@testing-library/react-native` + jest-expo.

**Spec:** `docs/superpowers/specs/2026-06-06-link-wallet-design.md` (Sections 3, 8.1, 8.2, 8.3). **Foundation already built:** types, stores, theme tokens, platform registry, validation — see `docs/superpowers/plans/2026-06-06-link-wallet-phase1-foundation.md`.

**Package manager note:** Use `npx` for all commands (`npx jest …`, `npx tsc …`, `npx expo …`). No `npm install` / `yarn install` is needed — every dependency is already installed.

---

## Conventions for every task

- Run a single test file: `npx jest <path>`
- Type-check: `npx tsc --noEmit` (must stay clean)
- Tests mock Expo Router where a screen uses navigation hooks. Standard mock (place at top of the test file, after imports):
  ```ts
  const mockReplace = jest.fn()
  const mockPush = jest.fn()
  jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace, push: mockPush, back: jest.fn() }),
    Redirect: ({ href }: { href: string }) => null,
    Stack: Object.assign(() => null, { Screen: () => null }),
    Tabs: Object.assign(() => null, { Screen: () => null }),
    Link: ({ children }: any) => children,
  }))
  ```
- Components read colors only via `useTheme()` (never hardcode). Default theme = light (`#E9E9E9` bg, `#FFFFFF` cards, `#1A1A1A` buttons, `#C5F24A` accent).
- Fonts: `Poppins_400Regular`, `Poppins_500Medium`, `Poppins_600SemiBold`, `Poppins_700Bold`, `Poppins_800ExtraBold`.

---

## File Structure (this phase)

```
src/
  components/
    Card.tsx              white rounded surface
    PillButton.tsx        pill button (primary black / accent lime)
    TextField.tsx         labelled text input with error
    TagChip.tsx           selectable skill-tag pill
    Avatar.tsx            circle/square/rounded image or initials
    StatusBadge.tsx       status dot + label
    PlatformIcon.tsx      colored circular platform chip
    EmptyState.tsx        icon + title + subtitle + optional CTA
    TabBar.tsx            custom bottom nav with center FAB
  lib/
    id.ts                 runtime id generator (profile id, etc.)
  app/
    _layout.tsx           (MODIFY) load fonts + hydrate + ThemeProvider + Stack
    index.tsx             (MODIFY) redirect: profile ? /(tabs) : /onboarding
    onboarding/
      _layout.tsx         stack for onboarding
      index.tsx           welcome screen
      setup.tsx           profile setup form (creates profile)
    (tabs)/
      _layout.tsx         Tabs with custom TabBar
      index.tsx           My Wallet (Home)
      discover.tsx        placeholder ("Coming soon")
      analytics.tsx       placeholder ("Coming soon")
      settings.tsx        placeholder ("Coming soon")
    link/
      add.tsx             Add Social Link screen
```

---

## Task 1: Runtime id helper

**Files:** Create `src/lib/id.ts`; Test `src/lib/id.test.ts`.

- [ ] **Step 1: Write the failing test**

```ts
// src/lib/id.test.ts
import { newId } from './id'

describe('newId', () => {
  it('produces a non-empty string with the given prefix', () => {
    const id = newId('usr')
    expect(id.startsWith('usr_')).toBe(true)
    expect(id.length).toBeGreaterThan(4)
  })
  it('produces distinct ids on successive calls', () => {
    expect(newId('x')).not.toBe(newId('x'))
  })
})
```

- [ ] **Step 2: Run, confirm FAIL**

Run: `npx jest src/lib/id.test.ts` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement**

```ts
// src/lib/id.ts
let seq = 0

/** Runtime-only unique id. Safe to use in app code (not in tests/workflows). */
export function newId(prefix: string): string {
  seq += 1
  return `${prefix}_${Date.now().toString(36)}_${seq}`
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests)**

Run: `npx jest src/lib/id.test.ts`

- [ ] **Step 5: Commit**

```bash
git add src/lib/id.ts src/lib/id.test.ts
git commit -m "feat: add runtime id helper"
```

---

## Task 2: Card + PillButton

**Files:** Create `src/components/Card.tsx`, `src/components/PillButton.tsx`; Test `src/components/PillButton.test.tsx`.

(`Card` is a thin presentational wrapper; `PillButton` carries behavior and is tested.)

- [ ] **Step 1: Write the failing test**

```tsx
// src/components/PillButton.test.tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { PillButton } from './PillButton'

describe('PillButton', () => {
  it('renders its label and fires onPress', () => {
    const onPress = jest.fn()
    const { getByText } = render(<PillButton label="Get started" onPress={onPress} />)
    fireEvent.press(getByText('Get started'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
  it('does not fire onPress when disabled', () => {
    const onPress = jest.fn()
    const { getByText } = render(<PillButton label="Next" onPress={onPress} disabled />)
    fireEvent.press(getByText('Next'))
    expect(onPress).not.toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL**

Run: `npx jest src/components/PillButton.test.tsx`

- [ ] **Step 3: Implement `src/components/Card.tsx`**

```tsx
import React from 'react'
import { View, ViewProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export function Card({ style, children, ...rest }: ViewProps) {
  const t = useTheme()
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: t.surface,
          borderRadius: t.cardRadius,
          padding: 16,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
          elevation: 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}
```

- [ ] **Step 4: Implement `src/components/PillButton.tsx`**

```tsx
import React from 'react'
import { Pressable, Text, ViewStyle } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = {
  label: string
  onPress?: () => void
  variant?: 'primary' | 'accent'
  disabled?: boolean
  style?: ViewStyle
}

export function PillButton({ label, onPress, variant = 'primary', disabled = false, style }: Props) {
  const t = useTheme()
  const bg = variant === 'accent' ? t.accent : t.buttonBg
  const fg = variant === 'accent' ? '#1A1A1A' : t.buttonText
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={disabled ? undefined : onPress}
      style={[
        {
          backgroundColor: bg,
          borderRadius: 30,
          paddingVertical: 16,
          paddingHorizontal: 24,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      <Text style={{ color: fg, fontFamily: 'Poppins_600SemiBold', fontSize: 15 }}>{label}</Text>
    </Pressable>
  )
}
```

- [ ] **Step 5: Run, confirm PASS (2 tests)**; then `npx tsc --noEmit` clean.

- [ ] **Step 6: Commit**

```bash
git add src/components/Card.tsx src/components/PillButton.tsx src/components/PillButton.test.tsx
git commit -m "feat: add Card and PillButton components"
```

---

## Task 3: TextField + TagChip

**Files:** Create `src/components/TextField.tsx`, `src/components/TagChip.tsx`; Test `src/components/TextField.test.tsx`, `src/components/TagChip.test.tsx`.

- [ ] **Step 1: Failing test `src/components/TextField.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { TextField } from './TextField'

describe('TextField', () => {
  it('renders label and calls onChangeText', () => {
    const onChangeText = jest.fn()
    const { getByText, getByPlaceholderText } = render(
      <TextField label="Name" placeholder="Your name" value="" onChangeText={onChangeText} />
    )
    expect(getByText('Name')).toBeTruthy()
    fireEvent.changeText(getByPlaceholderText('Your name'), 'Robert')
    expect(onChangeText).toHaveBeenCalledWith('Robert')
  })
  it('shows an error message when provided', () => {
    const { getByText } = render(
      <TextField label="Username" value="ab" onChangeText={() => {}} error="Too short" />
    )
    expect(getByText('Too short')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.** `npx jest src/components/TextField.test.tsx`

- [ ] **Step 3: Implement `src/components/TextField.tsx`**

```tsx
import React from 'react'
import { View, Text, TextInput, TextInputProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = TextInputProps & {
  label: string
  error?: string
}

export function TextField({ label, error, style, ...rest }: Props) {
  const t = useTheme()
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ color: t.textSecondary, fontFamily: 'Poppins_500Medium', fontSize: 12, marginBottom: 6 }}>
        {label}
      </Text>
      <TextInput
        placeholderTextColor={t.textSecondary}
        style={[
          {
            backgroundColor: t.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: error ? '#E5484D' : t.border,
            paddingHorizontal: 14,
            paddingVertical: 12,
            fontFamily: 'Poppins_400Regular',
            fontSize: 14,
            color: t.textPrimary,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text style={{ color: '#E5484D', fontFamily: 'Poppins_400Regular', fontSize: 11, marginTop: 4 }}>
          {error}
        </Text>
      ) : null}
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests).**

- [ ] **Step 5: Failing test `src/components/TagChip.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { TagChip } from './TagChip'

describe('TagChip', () => {
  it('renders the tag text prefixed with #', () => {
    const { getByText } = render(<TagChip label="design" />)
    expect(getByText('#design')).toBeTruthy()
  })
  it('fires onPress with the label when tapped', () => {
    const onPress = jest.fn()
    const { getByText } = render(<TagChip label="dev" onPress={onPress} />)
    fireEvent.press(getByText('#dev'))
    expect(onPress).toHaveBeenCalledWith('dev')
  })
})
```

- [ ] **Step 6: Run, confirm FAIL.**

- [ ] **Step 7: Implement `src/components/TagChip.tsx`**

```tsx
import React from 'react'
import { Pressable, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = {
  label: string
  selected?: boolean
  onPress?: (label: string) => void
}

export function TagChip({ label, selected = false, onPress }: Props) {
  const t = useTheme()
  return (
    <Pressable
      onPress={onPress ? () => onPress(label) : undefined}
      style={{
        backgroundColor: selected ? t.accent : t.border,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text
        style={{
          color: selected ? '#1A1A1A' : t.textSecondary,
          fontFamily: 'Poppins_500Medium',
          fontSize: 12,
        }}
      >
        #{label}
      </Text>
    </Pressable>
  )
}
```

- [ ] **Step 8: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 9: Commit**

```bash
git add src/components/TextField.tsx src/components/TextField.test.tsx src/components/TagChip.tsx src/components/TagChip.test.tsx
git commit -m "feat: add TextField and TagChip components"
```

---

## Task 4: Avatar + StatusBadge + PlatformIcon

**Files:** Create `src/components/Avatar.tsx`, `src/components/StatusBadge.tsx`, `src/components/PlatformIcon.tsx`; Test `src/components/StatusBadge.test.tsx`, `src/components/PlatformIcon.test.tsx`.

- [ ] **Step 1: Failing test `src/components/StatusBadge.test.tsx`**

```tsx
import React from 'react'
import { render } from '@testing-library/react-native'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it('maps each status to its label', () => {
    expect(render(<StatusBadge status="open" />).getByText('Open to work')).toBeTruthy()
    expect(render(<StatusBadge status="freelance" />).getByText('Available for freelance')).toBeTruthy()
    expect(render(<StatusBadge status="unavailable" />).getByText('Not available')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/StatusBadge.tsx`**

```tsx
import React from 'react'
import { View, Text } from 'react-native'
import { ProfileStatus } from '../types'

const LABELS: Record<ProfileStatus, string> = {
  open: 'Open to work',
  freelance: 'Available for freelance',
  unavailable: 'Not available',
}
const DOT: Record<ProfileStatus, string> = {
  open: '#3FB950',
  freelance: '#D29922',
  unavailable: '#8B949E',
}

export function StatusBadge({ status }: { status: ProfileStatus }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(0,0,0,0.04)',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
      }}
    >
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: DOT[status], marginRight: 6 }} />
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: '#444' }}>{LABELS[status]}</Text>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS.**

- [ ] **Step 5: Failing test `src/components/PlatformIcon.test.tsx`**

```tsx
import React from 'react'
import { render } from '@testing-library/react-native'
import { PlatformIcon } from './PlatformIcon'

describe('PlatformIcon', () => {
  it('renders the platform icon glyph', () => {
    const { getByText } = render(<PlatformIcon platform="instagram" />)
    expect(getByText('📷')).toBeTruthy()
  })
  it('falls back to the custom glyph for unknown platforms', () => {
    const { getByText } = render(<PlatformIcon platform="nope" />)
    expect(getByText('🔗')).toBeTruthy()
  })
})
```

- [ ] **Step 6: Run, confirm FAIL.**

- [ ] **Step 7: Implement `src/components/PlatformIcon.tsx`**

```tsx
import React from 'react'
import { View, Text } from 'react-native'
import { getPlatform } from '../theme/platforms'

export function PlatformIcon({ platform, size = 40 }: { platform: string; size?: number }) {
  const def = getPlatform(platform)
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: def.color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: size * 0.45 }}>{def.icon}</Text>
    </View>
  )
}
```

- [ ] **Step 8: Implement `src/components/Avatar.tsx`** (no dedicated test — purely presentational; exercised by the Home screen test)

```tsx
import React from 'react'
import { View, Image, Text } from 'react-native'
import { AvatarShape } from '../types'
import { useTheme } from '../theme/ThemeProvider'

const RADIUS: Record<AvatarShape, (s: number) => number> = {
  circle: (s) => s / 2,
  rounded: () => 16,
  square: () => 6,
}

export function Avatar({
  uri,
  name = '',
  size = 56,
  shape = 'circle',
}: {
  uri?: string
  name?: string
  size?: number
  shape?: AvatarShape
}) {
  const t = useTheme()
  const radius = RADIUS[shape](size)
  if (uri) {
    return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: radius }} />
  }
  const initials = name.trim().slice(0, 1).toUpperCase() || '?'
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: t.border,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: size * 0.4, color: t.textSecondary }}>
        {initials}
      </Text>
    </View>
  )
}
```

- [ ] **Step 9: Run all three component tests, confirm PASS; `npx tsc --noEmit` clean.**

Run: `npx jest src/components/StatusBadge.test.tsx src/components/PlatformIcon.test.tsx`

- [ ] **Step 10: Commit**

```bash
git add src/components/Avatar.tsx src/components/StatusBadge.tsx src/components/StatusBadge.test.tsx src/components/PlatformIcon.tsx src/components/PlatformIcon.test.tsx
git commit -m "feat: add Avatar, StatusBadge, PlatformIcon components"
```

---

## Task 5: EmptyState component

**Files:** Create `src/components/EmptyState.tsx`; Test `src/components/EmptyState.test.tsx`.

- [ ] **Step 1: Failing test**

```tsx
// src/components/EmptyState.test.tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('renders icon, title, subtitle', () => {
    const { getByText } = render(<EmptyState icon="🔗" title="No links yet" subtitle="Add your first" />)
    expect(getByText('No links yet')).toBeTruthy()
    expect(getByText('Add your first')).toBeTruthy()
  })
  it('renders a CTA that fires when present', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <EmptyState icon="🔗" title="No links yet" ctaLabel="Add link" onCtaPress={onPress} />
    )
    fireEvent.press(getByText('Add link'))
    expect(onPress).toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/EmptyState.tsx`**

```tsx
import React from 'react'
import { View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import { PillButton } from './PillButton'

export function EmptyState({
  icon,
  title,
  subtitle,
  ctaLabel,
  onCtaPress,
}: {
  icon: string
  title: string
  subtitle?: string
  ctaLabel?: string
  onCtaPress?: () => void
}) {
  const t = useTheme()
  return (
    <View style={{ alignItems: 'center', paddingVertical: 32, paddingHorizontal: 24 }}>
      <Text style={{ fontSize: 40, marginBottom: 12 }}>{icon}</Text>
      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginBottom: 4 }}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={{
            fontFamily: 'Poppins_400Regular',
            fontSize: 13,
            color: t.textSecondary,
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          {subtitle}
        </Text>
      ) : null}
      {ctaLabel && onCtaPress ? <PillButton label={ctaLabel} variant="accent" onPress={onCtaPress} /> : null}
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/components/EmptyState.tsx src/components/EmptyState.test.tsx
git commit -m "feat: add EmptyState component"
```

---

## Task 6: Root layout — fonts, hydration, redirect

**Files:** Modify `src/app/_layout.tsx`, `src/app/index.tsx`.

This makes the app load Poppins, gate on fonts + hydration, wrap in ThemeProvider, and route to onboarding when there is no profile.

- [ ] **Step 1: Replace `src/app/_layout.tsx`**

```tsx
import { useEffect, useState } from 'react'
import { Stack } from 'expo-router'
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins'
import { hydrateStores, subscribePersistence } from '../services/persistence'
import { ThemeProvider } from '../theme/ThemeProvider'
import { useProfileStore } from '../store/profileStore'

export default function RootLayout() {
  const [hydrated, setHydrated] = useState(false)
  const profile = useProfileStore((s) => s.profile)
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  })

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    hydrateStores().then(() => {
      unsubscribe = subscribePersistence()
      setHydrated(true)
    })
    return () => unsubscribe?.()
  }, [])

  if (!hydrated || !fontsLoaded) return null

  return (
    <ThemeProvider theme={profile?.theme} accentColor={profile?.accentColor}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="link/add" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  )
}
```

- [ ] **Step 2: Replace `src/app/index.tsx`**

```tsx
import { Redirect } from 'expo-router'
import { useProfileStore } from '../store/profileStore'

export default function Index() {
  const profile = useProfileStore((s) => s.profile)
  return <Redirect href={profile ? '/(tabs)' : '/onboarding'} />
}
```

- [ ] **Step 3: Verify type-check**

Run: `npx tsc --noEmit` — Expected: clean. (Routes referenced by `<Stack.Screen>` are created in later tasks; expo-router does not type-check route existence here, and `typedRoutes` resolves at build time.)

- [ ] **Step 4: Commit**

```bash
git add src/app/_layout.tsx src/app/index.tsx
git commit -m "feat: load Poppins, gate on hydration, redirect to onboarding"
```

---

## Task 7: Onboarding — welcome screen

**Files:** Create `src/app/onboarding/_layout.tsx`, `src/app/onboarding/index.tsx`; Test `src/app/onboarding/index.test.tsx`.

Welcome screen mirrors the mockup: hero area, headline "Smart is your Digital Business Card", black "Get started" pill that routes to setup.

- [ ] **Step 1: Failing test `src/app/onboarding/index.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), back: jest.fn() }),
}))

import Welcome from './index'

describe('Onboarding welcome', () => {
  beforeEach(() => mockPush.mockClear())
  it('shows the headline and navigates to setup on Get started', () => {
    const { getByText } = render(<Welcome />)
    expect(getByText(/Digital Business/i)).toBeTruthy()
    fireEvent.press(getByText('Get started'))
    expect(mockPush).toHaveBeenCalledWith('/onboarding/setup')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/onboarding/_layout.tsx`**

```tsx
import { Stack } from 'expo-router'

export default function OnboardingLayout() {
  return <Stack screenOptions={{ headerShown: false }} />
}
```

- [ ] **Step 4: Implement `src/app/onboarding/index.tsx`**

```tsx
import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PillButton } from '../../components/PillButton'

export default function Welcome() {
  const t = useTheme()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1, padding: 16 }}>
        {/* hero */}
        <View
          style={{
            flex: 1,
            borderRadius: 28,
            backgroundColor: '#cfd4d8',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 64 }}>💳</Text>
        </View>
        <Card style={{ padding: 24 }}>
          <Text
            style={{
              fontFamily: 'Poppins_800ExtraBold',
              fontSize: 28,
              lineHeight: 34,
              color: t.textPrimary,
              marginBottom: 20,
            }}
          >
            Smart is your{'\n'}Digital Business Card
          </Text>
          <PillButton label="Get started" onPress={() => router.push('/onboarding/setup')} />
        </Card>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 5: Run, confirm PASS; `npx tsc --noEmit` clean.**

- [ ] **Step 6: Commit**

```bash
git add src/app/onboarding/_layout.tsx src/app/onboarding/index.tsx src/app/onboarding/index.test.tsx
git commit -m "feat: add onboarding welcome screen"
```

---

## Task 8: Onboarding — setup screen (creates profile)

**Files:** Create `src/app/onboarding/setup.tsx`; Test `src/app/onboarding/setup.test.tsx`.

Form: name, username (validated against seeded names via `validateUsername`), bio, status picker, skill tags. On submit, creates the profile via `useProfileStore.setProfile` and routes to `/(tabs)`.

- [ ] **Step 1: Failing test `src/app/onboarding/setup.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockReplace = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, push: jest.fn(), back: jest.fn() }),
}))

import Setup from './setup'
import { useProfileStore } from '../../store/profileStore'

describe('Onboarding setup', () => {
  beforeEach(() => {
    mockReplace.mockClear()
    useProfileStore.setState({ profile: null })
  })

  it('disables Create until name and a valid username are entered', () => {
    const { getByText, getByPlaceholderText } = render(<Setup />)
    const create = getByText('Create my wallet')
    fireEvent.press(create)
    expect(useProfileStore.getState().profile).toBeNull() // nothing happened

    fireEvent.changeText(getByPlaceholderText('Your name'), 'Robert Fox')
    fireEvent.changeText(getByPlaceholderText('username'), 'robertfox')
    fireEvent.press(getByText('Create my wallet'))

    const p = useProfileStore.getState().profile
    expect(p?.name).toBe('Robert Fox')
    expect(p?.username).toBe('robertfox')
    expect(mockReplace).toHaveBeenCalledWith('/(tabs)')
  })

  it('shows an error for a too-short username', () => {
    const { getByText, getByPlaceholderText } = render(<Setup />)
    fireEvent.changeText(getByPlaceholderText('Your name'), 'A')
    fireEvent.changeText(getByPlaceholderText('username'), 'ab')
    fireEvent.press(getByText('Create my wallet'))
    expect(getByText(/at least 3 characters/i)).toBeTruthy()
    expect(useProfileStore.getState().profile).toBeNull()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/onboarding/setup.tsx`**

```tsx
import React, { useState } from 'react'
import { ScrollView, View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { TextField } from '../../components/TextField'
import { TagChip } from '../../components/TagChip'
import { PillButton } from '../../components/PillButton'
import { useProfileStore } from '../../store/profileStore'
import { validateUsername } from '../../services/validation'
import { discoverySeed } from '../../services/discoverySeed'
import { DEFAULT_ACCENT } from '../../theme/tokens'
import { newId } from '../../lib/id'
import { ProfileStatus } from '../../types'

const SUGGESTED_TAGS = ['design', 'dev', 'marketing', 'product', 'photography', 'writing']
const STATUSES: { key: ProfileStatus; label: string }[] = [
  { key: 'open', label: 'Open to work' },
  { key: 'freelance', label: 'Freelance' },
  { key: 'unavailable', label: 'Not available' },
]
const takenUsernames = discoverySeed.map((w) => w.profile.username)

export default function Setup() {
  const t = useTheme()
  const router = useRouter()
  const setProfile = useProfileStore((s) => s.setProfile)

  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [bio, setBio] = useState('')
  const [status, setStatus] = useState<ProfileStatus>('open')
  const [tags, setTags] = useState<string[]>([])
  const [usernameError, setUsernameError] = useState<string | undefined>(undefined)

  const toggleTag = (tag: string) =>
    setTags((cur) => (cur.includes(tag) ? cur.filter((x) => x !== tag) : [...cur, tag]))

  const onCreate = () => {
    if (!name.trim()) return
    const u = validateUsername(username, takenUsernames)
    if (!u.valid) {
      setUsernameError(u.error)
      return
    }
    setUsernameError(undefined)
    setProfile({
      id: newId('usr'),
      name: name.trim(),
      username: username.trim(),
      bio: bio.trim(),
      avatar: '',
      tags,
      status,
      theme: 'light',
      accentColor: DEFAULT_ACCENT,
      avatarShape: 'circle',
      pinnedLinkId: null,
      createdAt: new Date().toISOString(),
    })
    router.replace('/(tabs)')
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text
            style={{ fontFamily: 'Poppins_800ExtraBold', fontSize: 24, color: t.textPrimary, marginBottom: 4 }}
          >
            Set up your wallet
          </Text>
          <Text
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 13, color: t.textSecondary, marginBottom: 20 }}
          >
            This is how people will see you.
          </Text>

          <TextField label="Name" placeholder="Your name" value={name} onChangeText={setName} />
          <TextField
            label="Username"
            placeholder="username"
            autoCapitalize="none"
            value={username}
            onChangeText={(v) => {
              setUsername(v)
              if (usernameError) setUsernameError(undefined)
            }}
            error={usernameError}
          />
          <TextField
            label="Bio"
            placeholder="What do you do?"
            value={bio}
            onChangeText={setBio}
            multiline
          />

          <Text
            style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8 }}
          >
            Status
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
            {STATUSES.map((s) => (
              <TagChip
                key={s.key}
                label={s.label}
                selected={status === s.key}
                onPress={() => setStatus(s.key)}
              />
            ))}
          </View>

          <Text
            style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8 }}
          >
            Skills
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 }}>
            {SUGGESTED_TAGS.map((tag) => (
              <TagChip key={tag} label={tag} selected={tags.includes(tag)} onPress={toggleTag} />
            ))}
          </View>

          <PillButton label="Create my wallet" onPress={onCreate} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

> Note: the status `TagChip` shows a plain label (no leading `#` semantically needed, but TagChip prepends `#`). That's acceptable for Phase 2; the visual is a selectable pill. The test only checks name/username behavior.

- [ ] **Step 4: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add src/app/onboarding/setup.tsx src/app/onboarding/setup.test.tsx
git commit -m "feat: add onboarding setup screen that creates the profile"
```

---

## Task 9: Tabs layout + custom TabBar + placeholder tabs

**Files:** Create `src/components/TabBar.tsx`, `src/app/(tabs)/_layout.tsx`, `src/app/(tabs)/discover.tsx`, `src/app/(tabs)/analytics.tsx`, `src/app/(tabs)/settings.tsx`; Test `src/components/TabBar.test.tsx`. (The `(tabs)/index.tsx` Home screen is Task 10.)

The TabBar renders 4 tab buttons (Home, Discover, Analytics, Settings) plus a center FAB that routes to `/link/add`.

- [ ] **Step 1: Failing test `src/components/TabBar.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import { TabBar } from './TabBar'

function makeProps(activeIndex = 0) {
  const navigate = jest.fn()
  const props: any = {
    state: {
      index: activeIndex,
      routes: [
        { key: 'index', name: 'index' },
        { key: 'discover', name: 'discover' },
        { key: 'analytics', name: 'analytics' },
        { key: 'settings', name: 'settings' },
      ],
    },
    navigation: { navigate },
    descriptors: {},
  }
  return { props, navigate }
}

describe('TabBar', () => {
  beforeEach(() => mockPush.mockClear())
  it('navigates between tabs when a tab is pressed', () => {
    const { props, navigate } = makeProps(0)
    const { getByTestId } = render(<TabBar {...props} />)
    fireEvent.press(getByTestId('tab-settings'))
    expect(navigate).toHaveBeenCalledWith('settings')
  })
  it('routes to the add-link modal when the center FAB is pressed', () => {
    const { props } = makeProps(0)
    const { getByTestId } = render(<TabBar {...props} />)
    fireEvent.press(getByTestId('tab-fab'))
    expect(mockPush).toHaveBeenCalledWith('/link/add')
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/components/TabBar.tsx`**

```tsx
import React from 'react'
import { View, Pressable, Text } from 'react-native'
import { useRouter } from 'expo-router'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useTheme } from '../theme/ThemeProvider'

const ICON: Record<string, string> = {
  index: '🏠',
  discover: '🔳',
  analytics: '📊',
  settings: '⚙️',
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const t = useTheme()
  const router = useRouter()
  const routes = state.routes
  const mid = Math.ceil(routes.length / 2)
  const left = routes.slice(0, mid)
  const right = routes.slice(mid)

  const renderTab = (route: { key: string; name: string }) => {
    const isActive = state.routes[state.index].key === route.key
    return (
      <Pressable
        key={route.key}
        testID={`tab-${route.name}`}
        onPress={() => navigation.navigate(route.name)}
        style={{ flex: 1, alignItems: 'center' }}
      >
        <Text style={{ fontSize: 18, opacity: isActive ? 1 : 0.4 }}>{ICON[route.name] ?? '•'}</Text>
      </Pressable>
    )
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: t.surface,
        marginHorizontal: 16,
        marginBottom: 24,
        borderRadius: 28,
        height: 60,
        paddingHorizontal: 8,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
      }}
    >
      {left.map(renderTab)}
      <Pressable
        testID="tab-fab"
        onPress={() => router.push('/link/add')}
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: t.buttonBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginHorizontal: 4,
        }}
      >
        <Text style={{ color: t.accent, fontSize: 26, fontFamily: 'Poppins_600SemiBold', lineHeight: 30 }}>+</Text>
      </Pressable>
      {right.map(renderTab)}
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (2 tests).**

- [ ] **Step 5: Implement `src/app/(tabs)/_layout.tsx`**

```tsx
import { Tabs } from 'expo-router'
import { TabBar } from '../../components/TabBar'

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="discover" />
      <Tabs.Screen name="analytics" />
      <Tabs.Screen name="settings" />
    </Tabs>
  )
}
```

- [ ] **Step 6: Implement the three placeholder tab screens.** Each is the same shape with different text.

`src/app/(tabs)/discover.tsx`:
```tsx
import React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../theme/ThemeProvider'
import { EmptyState } from '../../components/EmptyState'

export default function Discover() {
  const t = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1, justifyContent: 'center' }}>
        <EmptyState icon="🔳" title="Discover" subtitle="Coming soon" />
      </SafeAreaView>
    </View>
  )
}
```

`src/app/(tabs)/analytics.tsx` — identical but `icon="📊"`, `title="Analytics"`.

`src/app/(tabs)/settings.tsx` — identical but `icon="⚙️"`, `title="Settings"`.

- [ ] **Step 7: `npx tsc --noEmit` clean.**

- [ ] **Step 8: Commit**

```bash
git add src/components/TabBar.tsx src/components/TabBar.test.tsx "src/app/(tabs)/_layout.tsx" "src/app/(tabs)/discover.tsx" "src/app/(tabs)/analytics.tsx" "src/app/(tabs)/settings.tsx"
git commit -m "feat: add tabs layout with custom TabBar and placeholder tabs"
```

---

## Task 10: My Wallet (Home) screen

**Files:** Create `src/app/(tabs)/index.tsx`; Test `src/app/(tabs)/index.test.tsx`.

Mirrors the mockup: header (eye / "My Wallet" / send), profile card (avatar, name, @username, tags, status badge), active-links count + links list grouped, "Add new" card, "Upgrade now" lime pill. Tapping a link increments its click counter and opens the URL; "Add new" routes to `/link/add`. Empty state when no links.

- [ ] **Step 1: Failing test `src/app/(tabs)/index.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))
const mockOpenURL = jest.fn()
jest.mock('react-native/Libraries/Linking/Linking', () => ({ openURL: (u: string) => mockOpenURL(u) }))

import Home from './index'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO at Orbix', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('My Wallet home', () => {
  beforeEach(() => {
    mockPush.mockClear(); mockOpenURL.mockClear()
    useProfileStore.setState({ profile: sample })
    useLinksStore.setState({ links: [], sections: [] })
  })

  it('renders the profile name, username and status', () => {
    const { getByText } = render(<Home />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('@robertfox')).toBeTruthy()
    expect(getByText('Open to work')).toBeTruthy()
  })

  it('routes to add-link when Add new is pressed', () => {
    const { getByText } = render(<Home />)
    fireEvent.press(getByText('Add new link'))
    expect(mockPush).toHaveBeenCalledWith('/link/add')
  })

  it('opens a link and increments its click counter when tapped', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/robertfox', icon: 'instagram', section: null,
    })
    const { getByText } = render(<Home />)
    fireEvent.press(getByText('Instagram'))
    expect(mockOpenURL).toHaveBeenCalledWith('https://instagram.com/robertfox')
    expect(useLinksStore.getState().links[0].clicks).toBe(1)
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/(tabs)/index.tsx`**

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
import { PlatformIcon } from '../../components/PlatformIcon'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'

export default function Home() {
  const t = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const links = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)

  if (!profile) return null

  const activeLinks = links.filter((l) => l.active).sort((a, b) => a.order - b.order)

  const openLink = (id: string, url: string) => {
    incrementClicks(id)
    Linking.openURL(url)
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          {/* header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <Text style={{ fontSize: 18 }}>👁️</Text>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>My Wallet</Text>
            <Text style={{ fontSize: 18 }}>➤</Text>
          </View>

          {/* profile card */}
          <Card style={{ marginBottom: 14 }}>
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
              <Text
                style={{
                  fontFamily: 'Poppins_400Regular',
                  fontSize: 13,
                  color: t.textSecondary,
                  marginTop: 8,
                }}
              >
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
            <View
              style={{
                marginTop: 12,
                paddingTop: 10,
                borderTopWidth: 1,
                borderTopColor: t.border,
              }}
            >
              <StatusBadge status={profile.status} />
            </View>
          </Card>

          {/* add new */}
          <Card style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                  Add new link
                </Text>
                <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}>
                  Social, portfolio, contact
                </Text>
              </View>
              <Pressable
                onPress={() => router.push('/link/add')}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: t.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 20, color: t.textPrimary }}>+</Text>
              </Pressable>
            </View>
          </Card>

          {/* links */}
          {activeLinks.length === 0 ? (
            <Card>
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
              <Text
                style={{
                  fontFamily: 'Poppins_600SemiBold',
                  fontSize: 13,
                  color: t.textPrimary,
                  marginBottom: 10,
                }}
              >
                {activeLinks.length} active link{activeLinks.length > 1 ? 's' : ''}
              </Text>
              {activeLinks.map((link) => (
                <Pressable
                  key={link.id}
                  onPress={() => openLink(link.id, link.url)}
                  style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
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
                  <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: t.textSecondary }}>
                    {link.clicks} taps
                  </Text>
                </Pressable>
              ))}
            </Card>
          )}

          <PillButton label="💎  Upgrade now" variant="accent" onPress={() => {}} style={{ marginTop: 4 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (3 tests); `npx tsc --noEmit` clean.**

- [ ] **Step 5: Commit**

```bash
git add "src/app/(tabs)/index.tsx" "src/app/(tabs)/index.test.tsx"
git commit -m "feat: add My Wallet home screen"
```

---

## Task 11: Add Social Link screen

**Files:** Create `src/app/link/add.tsx`; Test `src/app/link/add.test.tsx`.

Mirrors the mockup: header ("Add new social link"), search field, "Most Popular" row, category-grouped platform list. Tapping a platform reveals a handle input + "Add" that builds the URL via `buildPlatformUrl`, adds the link via `useLinksStore.addLink`, and routes back.

- [ ] **Step 1: Failing test `src/app/link/add.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack, push: jest.fn(), replace: jest.fn() }) }))

import AddLink from './add'
import { useLinksStore } from '../../store/linksStore'

describe('Add Social Link', () => {
  beforeEach(() => {
    mockBack.mockClear()
    useLinksStore.setState({ links: [], sections: [] })
  })

  it('adds a social link with a built URL and navigates back', () => {
    const { getByText, getByPlaceholderText } = render(<AddLink />)
    fireEvent.press(getByText('Instagram')) // select platform
    fireEvent.changeText(getByPlaceholderText('your handle or URL'), 'robertfox')
    fireEvent.press(getByText('Add link'))

    const links = useLinksStore.getState().links
    expect(links).toHaveLength(1)
    expect(links[0].platform).toBe('instagram')
    expect(links[0].url).toBe('https://instagram.com/robertfox')
    expect(mockBack).toHaveBeenCalled()
  })

  it('does not add a link when the value is empty', () => {
    const { getByText } = render(<AddLink />)
    fireEvent.press(getByText('Instagram'))
    fireEvent.press(getByText('Add link'))
    expect(useLinksStore.getState().links).toHaveLength(0)
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/link/add.tsx`**

```tsx
import React, { useMemo, useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PlatformIcon } from '../../components/PlatformIcon'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { platforms, getPlatform, buildPlatformUrl } from '../../theme/platforms'
import { useLinksStore } from '../../store/linksStore'
import { validateUrl } from '../../services/validation'
import { LinkCategory } from '../../types'

const POPULAR = ['instagram', 'twitter', 'linkedin', 'github']
const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact']
const CATEGORY_TITLE: Record<LinkCategory, string> = {
  social: 'Social',
  portfolio: 'Portfolio',
  contact: 'Contact',
  custom: 'Custom',
}

export default function AddLink() {
  const t = useTheme()
  const router = useRouter()
  const addLink = useLinksStore((s) => s.addLink)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | undefined>(undefined)

  const byCategory = useMemo(() => {
    const q = query.trim().toLowerCase()
    const groups: Record<string, string[]> = {}
    for (const key of Object.keys(platforms)) {
      const def = platforms[key]
      if (q && !def.label.toLowerCase().includes(q) && !key.includes(q)) continue
      groups[def.category] = groups[def.category] ?? []
      groups[def.category].push(key)
    }
    return groups
  }, [query])

  const onAdd = () => {
    if (!selected) return
    const v = value.trim()
    if (!v) {
      setError('Enter your handle or URL')
      return
    }
    const url = buildPlatformUrl(selected, v)
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    const def = getPlatform(selected)
    addLink({
      category: def.category,
      platform: selected,
      label: def.label,
      url,
      icon: selected,
      section: null,
    })
    router.back()
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>
              Add new social link
            </Text>
          </View>

          <Card style={{ marginBottom: 14 }}>
            <TextField
              label="Search"
              placeholder="Search links"
              value={query}
              autoCapitalize="none"
              onChangeText={setQuery}
            />
          </Card>

          {/* most popular */}
          <Card style={{ marginBottom: 14 }}>
            <Text
              style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 10 }}
            >
              Most Popular
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {POPULAR.map((key) => (
                <Pressable key={key} onPress={() => setSelected(key)} style={{ alignItems: 'center' }}>
                  <PlatformIcon platform={key} size={48} />
                  <Text
                    style={{
                      fontFamily: 'Poppins_500Medium',
                      fontSize: 10,
                      color: t.textSecondary,
                      marginTop: 4,
                    }}
                  >
                    {getPlatform(key).label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Card>

          {/* selected platform input */}
          {selected ? (
            <Card style={{ marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <PlatformIcon platform={selected} size={40} />
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 14,
                    color: t.textPrimary,
                    marginLeft: 10,
                  }}
                >
                  {getPlatform(selected).label}
                </Text>
              </View>
              <TextField
                label="Handle or URL"
                placeholder="your handle or URL"
                autoCapitalize="none"
                value={value}
                onChangeText={(v) => {
                  setValue(v)
                  if (error) setError(undefined)
                }}
                error={error}
              />
              <PillButton label="Add link" onPress={onAdd} />
            </Card>
          ) : null}

          {/* category browse */}
          {CATEGORY_ORDER.map((cat) =>
            byCategory[cat] && byCategory[cat].length > 0 ? (
              <Card key={cat} style={{ marginBottom: 14 }}>
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 13,
                    color: t.textPrimary,
                    marginBottom: 10,
                  }}
                >
                  {CATEGORY_TITLE[cat]}
                </Text>
                {byCategory[cat].map((key) => (
                  <Pressable
                    key={key}
                    onPress={() => setSelected(key)}
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                  >
                    <PlatformIcon platform={key} size={34} />
                    <Text
                      style={{
                        fontFamily: 'Poppins_500Medium',
                        fontSize: 14,
                        color: t.textPrimary,
                        marginLeft: 12,
                      }}
                    >
                      {getPlatform(key).label}
                    </Text>
                  </Pressable>
                ))}
              </Card>
            ) : null
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

> Note: the test taps the "Instagram" text. "Instagram" appears in both the Most Popular row label and the Social list. `getByText('Instagram')` would match multiple. To keep the test unambiguous, the test selects via the **Most Popular** entry first rendered; if `getByText` throws on multiple matches, change the test to `getAllByText('Instagram')[0]`. Implement so that the first `Instagram` occurrence is the Most Popular one (it renders before the category list — it is). If the test fails on multiple matches, update the test to `fireEvent.press(getAllByText('Instagram')[0])` and import `getAllByText`.

- [ ] **Step 4: Run, confirm PASS (2 tests); `npx tsc --noEmit` clean.** If the multiple-match issue occurs, apply the `getAllByText('Instagram')[0]` fix noted above, re-run.

- [ ] **Step 5: Commit**

```bash
git add src/app/link/add.tsx src/app/link/add.test.tsx
git commit -m "feat: add Add Social Link screen"
```

---

## Task 12: Full verification — tests, type-check, bundle, visual

**Files:** none (verification only).

- [ ] **Step 1: Full test suite**

Run: `npx jest`
Expected: all suites pass — foundation (50) + new component/screen tests. Report totals.

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit` — Expected: clean.

- [ ] **Step 3: Bundle**

Run: `npx expo export --platform ios --output-dir /tmp/lw-export-p2`
Expected: "iOS Bundled … (N modules)", no resolution errors. Then `rm -rf /tmp/lw-export-p2`.

- [ ] **Step 4: Visual smoke (web + headless screenshot)**

Start web server (background): `CI=1 BROWSER=none npx expo start --web --port 8082`
Wait for `http://localhost:8082` to return HTTP 200, then drive with the existing Playwright pattern:
- Navigate to `http://localhost:8082` → should land on the **Onboarding welcome** (no profile yet). Screenshot. Confirm headline "Smart is your Digital Business Card" and a "Get started" button.
- (Optional) click "Get started", fill name/username, submit → should land on My Wallet. Screenshot.

Stop the web server (`pkill -f "expo start --web"`).

- [ ] **Step 5: Commit any verification fixes** (only if Step 1–4 surfaced and required code changes).

---

## Self-Review (completed during planning)

**Spec coverage (Phase 2 scope = §3 tokens applied, §8.1 onboarding, §8.2 My Wallet, §8.3 add/edit-link):**
- §3 tokens → every component reads `useTheme()`; Poppins loaded (Task 6) ✓
- §8.1 onboarding (username availability via `validateUsername` vs seeded names, name/bio/tags/status) → Tasks 7–8 ✓
- §8.2 My Wallet (profile card, links list w/ icon+label+url+click counter, add link, status, empty state) → Task 10 ✓
- §8.3 add link (platforms by category, most popular, build URL via registry, validation) → Task 11 ✓
- Navigation (onboarding redirect, tabs + center FAB) → Tasks 6, 9 ✓

**Deferred (correctly out of this phase):** drag-to-reorder, edit/delete link, pinned link, sections UI, profile editor + live preview, public profile, share, analytics screen, discovery feed. These are later phases. Drag-reorder (§8.2) is deferred to the My Wallet polish phase to keep this slice shippable; noted here so it is not mistaken for a gap.

**Placeholder scan:** No TBD/TODO; every code step has complete code; commands have expected output. The two "if the test hits X, adjust" notes (status chip `#`, multiple "Instagram" matches) are explicit, bounded fallbacks, not placeholders.

**Type consistency:** Components consume foundation exports verified against Phase 1: `useTheme()` tokens (`background, surface, textPrimary, textSecondary, buttonBg, buttonText, accent, border, cardRadius`); `useProfileStore.setProfile`, `useLinksStore.addLink/incrementClicks`; `getPlatform`, `buildPlatformUrl`, `platforms`; `validateUsername(value, taken)`, `validateUrl`; `discoverySeed`; `DEFAULT_ACCENT`; types `Profile, ProfileStatus, LinkCategory, AvatarShape`. `addLink` input matches the `NewLink` shape (`category, platform, label, url, icon, section`). Route strings (`/onboarding`, `/onboarding/setup`, `/(tabs)`, `/link/add`) consistent across screens and layout.
