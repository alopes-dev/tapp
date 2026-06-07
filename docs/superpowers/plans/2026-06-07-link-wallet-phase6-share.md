# Link Wallet — Phase 6: Share Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A share modal at `/share` with a QR code of the profile deep link, copy-to-clipboard, native share sheet, export-as-image, and an NFC "Coming soon" placeholder.

**Architecture:** `share/index.tsx` reads the local profile, builds the `wallet://u/<username>` link via the deeplink service, renders a captureable QR card (`react-native-qrcode-svg` inside a view-shot ref), and wires Copy (`expo-clipboard`), Share link (RN `Share`), and Save image (`react-native-view-shot` → `expo-sharing`).

**Tech Stack:** Expo SDK 54, react-native-qrcode-svg, react-native-svg, expo-clipboard, expo-sharing, react-native-view-shot, RN `Share`.

**Spec:** §8.6 (Share Flow). Uses `buildProfileUrl` from Phase 5.

**Conventions:** `npx jest <path>`, `npx tsc --noEmit`; mock `expo-router`, and the native modules per the test below.

---

## File Structure

```
src/app/share/index.tsx     (CREATE) share modal
src/app/_layout.tsx         (MODIFY) register share as a modal route
```

---

## Task 1: Register the share route

**Files:** Modify `src/app/_layout.tsx`.

- [ ] **Step 1: Add a Stack.Screen for `share`** inside the `<Stack>` (after the `link/reorder` screen):

```tsx
          <Stack.Screen name="share" options={{ presentation: 'modal' }} />
```

- [ ] **Step 2:** `npx tsc --noEmit` — clean.

- [ ] **Step 3: Commit**

```bash
git add src/app/_layout.tsx
git commit -m "feat: register share modal route"
```

---

## Task 2: Share screen

**Files:** Create `src/app/share/index.tsx`; Test `src/app/share/index.test.tsx`.

- [ ] **Step 1: Failing test `src/app/share/index.test.tsx`**

```tsx
import React from 'react'
import { render, fireEvent, waitFor } from '@testing-library/react-native'
import { Share } from 'react-native'

jest.mock('expo-router', () => ({ useRouter: () => ({ back: jest.fn() }) }))
jest.mock('react-native-qrcode-svg', () => {
  const React = require('react')
  const { View } = require('react-native')
  return { __esModule: true, default: () => React.createElement(View, { testID: 'qr-code' }) }
})
const mockSetString = jest.fn(() => Promise.resolve())
jest.mock('expo-clipboard', () => ({ setStringAsync: (s: string) => mockSetString(s) }))
const mockCapture = jest.fn(() => Promise.resolve('file://card.png'))
jest.mock('react-native-view-shot', () => ({ captureRef: (...a: any[]) => mockCapture(...a) }))
const mockIsAvailable = jest.fn(() => Promise.resolve(true))
const mockShareAsync = jest.fn(() => Promise.resolve())
jest.mock('expo-sharing', () => ({
  isAvailableAsync: () => mockIsAvailable(),
  shareAsync: (...a: any[]) => mockShareAsync(...a),
}))

import ShareScreen from './index'
import { useProfileStore } from '../../store/profileStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: [],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Share screen', () => {
  beforeEach(() => {
    mockSetString.mockClear(); mockCapture.mockClear(); mockShareAsync.mockClear()
    useProfileStore.setState({ profile: { ...sample } })
  })

  it('renders the QR code and the profile link', () => {
    const { getByTestId, getByText } = render(<ShareScreen />)
    expect(getByTestId('qr-code')).toBeTruthy()
    expect(getByText('wallet://u/robertfox')).toBeTruthy()
  })

  it('copies the link to the clipboard', async () => {
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Copy link'))
    await waitFor(() => expect(mockSetString).toHaveBeenCalledWith('wallet://u/robertfox'))
  })

  it('opens the native share sheet with the link', async () => {
    const spy = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' } as any)
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Share link'))
    await waitFor(() => expect(spy).toHaveBeenCalled())
    expect(spy.mock.calls[0][0]).toEqual(expect.objectContaining({ message: expect.stringContaining('wallet://u/robertfox') }))
    spy.mockRestore()
  })

  it('exports the card as an image via view-shot + sharing', async () => {
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Save as image'))
    await waitFor(() => expect(mockCapture).toHaveBeenCalled())
    await waitFor(() => expect(mockShareAsync).toHaveBeenCalledWith('file://card.png'))
  })

  it('shows the NFC coming-soon placeholder', () => {
    const { getByText } = render(<ShareScreen />)
    expect(getByText(/NFC/i)).toBeTruthy()
    expect(getByText(/Coming soon/i)).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run, confirm FAIL.**

- [ ] **Step 3: Implement `src/app/share/index.tsx`**

```tsx
import React, { useRef } from 'react'
import { View, Text, ScrollView, Pressable, Share } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import QRCode from 'react-native-qrcode-svg'
import * as Clipboard from 'expo-clipboard'
import * as Sharing from 'expo-sharing'
import { captureRef } from 'react-native-view-shot'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PillButton } from '../../components/PillButton'
import { useProfileStore } from '../../store/profileStore'
import { buildProfileUrl } from '../../services/deeplink'

export default function ShareScreen() {
  const t = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const cardRef = useRef<View>(null)

  if (!profile) return null
  const link = buildProfileUrl(profile.username)

  const onCopy = async () => {
    await Clipboard.setStringAsync(link)
  }

  const onShare = async () => {
    await Share.share({ message: `Check out my Link Wallet: ${link}`, url: link })
  }

  const onSaveImage = async () => {
    try {
      const uri = await captureRef(cardRef, { format: 'png', quality: 1 })
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri)
      }
    } catch {
      // capture/share failures are non-fatal
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Share wallet</Text>
          </View>

          {/* capturable QR card */}
          <View
            ref={cardRef}
            collapsable={false}
            style={{ backgroundColor: t.surface, borderRadius: t.cardRadius, padding: 24, alignItems: 'center', marginBottom: 20 }}
          >
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 18, color: t.textPrimary, marginBottom: 4 }}>
              {profile.name}
            </Text>
            <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 12, color: t.textSecondary, marginBottom: 16 }}>
              @{profile.username}
            </Text>
            <View style={{ backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16 }}>
              <QRCode value={link} size={200} backgroundColor="#FFFFFF" color="#1A1A1A" />
            </View>
            <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary, marginTop: 16 }}>
              {link}
            </Text>
          </View>

          <PillButton label="Copy link" onPress={onCopy} style={{ marginBottom: 10 }} />
          <PillButton label="Share link" variant="accent" onPress={onShare} style={{ marginBottom: 10 }} />
          <PillButton label="Save as image" onPress={onSaveImage} style={{ marginBottom: 10 }} />

          <Card style={{ opacity: 0.6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                📡  NFC bump
              </Text>
              <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: t.textSecondary }}>
                Coming soon
              </Text>
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
```

- [ ] **Step 4: Run, confirm PASS (5 tests); `npx tsc --noEmit` clean.**

> If `captureRef`'s ref type causes a tsc complaint, type the ref as `useRef<View>(null)` (already done) — `captureRef` accepts a ref or a component. If tsc still flags it, cast the call: `captureRef(cardRef as any, ...)`.

- [ ] **Step 5: Commit**

```bash
git add src/app/share/index.tsx src/app/share/index.test.tsx
git commit -m "feat: add share screen with QR, copy, share, export image"
```

---

## Task 3: Verification

- [ ] **Step 1:** `npx jest` — all pass; report totals.
- [ ] **Step 2:** `npx tsc --noEmit` — clean.
- [ ] **Step 3:** `npx expo export --platform ios --output-dir /tmp/lw-p6` — bundles; then `rm -rf /tmp/lw-p6`.

---

## Self-Review (planning)

- §8.6 QR from deep link → `QRCode value={buildProfileUrl(username)}` ✓
- §8.6 copy to clipboard → `Clipboard.setStringAsync` ✓
- §8.6 native share sheet → RN `Share.share` ✓
- §8.6 download/export as image → `captureRef` (view-shot) + `Sharing.shareAsync` ✓
- §8.6 NFC placeholder "Coming soon" → disabled-looking card ✓
- Entry points already wired: Home header ➤ → `/share` (Phase 5), Settings → "Share my wallet" → `/share` (Phase 4).
- **Type consistency:** `buildProfileUrl(username)` from Phase 5 deeplink service; route `/share` registered as modal in Task 1; mocks in test mirror real module APIs (`Clipboard.setStringAsync`, `Sharing.shareAsync`, `captureRef`, RN `Share.share`).
