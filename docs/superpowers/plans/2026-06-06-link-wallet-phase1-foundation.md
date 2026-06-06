# Link Wallet — Phase 1: Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up the Expo project and build the verified, UI-free core — types, design tokens, platform registry, validation, local storage, and all Zustand stores — entirely test-first.

**Architecture:** Clean layering. `src/types` holds shared types. `src/theme` holds design tokens + theme variants + the platform registry. `src/services` holds pure side-effect modules (storage, validation, debounce, persistence wiring). `src/store` holds Zustand stores (state + actions, no UI). UI components and screens come in later phases. Everything in this phase is unit-tested with Jest; nothing renders.

**Tech Stack:** React Native + Expo (latest stable, Expo Router template), TypeScript, Zustand v5, AsyncStorage, Jest (`jest-expo` preset) + `@testing-library/react-native`.

**Spec:** `docs/superpowers/specs/2026-06-06-link-wallet-design.md` (Sections 3, 4, 6, 7, 9, 12).

---

## File Structure (created in this phase)

```
app/
  _layout.tsx              Root layout (Expo Router) — minimal, redirect logic stub
  index.tsx                Temporary boot screen (replaced in Phase 2)
src/
  types/
    index.ts               Profile, Link, Section, Analytics, enums
  theme/
    tokens.ts              Theme variants (light/dark/glass/minimal) + ThemeTokens type
    ThemeProvider.tsx      Context + useTheme() hook
    platforms.ts           Platform registry (color, icon, urlTemplate, validate)
  services/
    storage.ts             AsyncStorage JSON load/save + keys
    validation.ts          validateUrl, validateUsername
    debounce.ts            debounce utility
    discoverySeed.ts       seeded sample wallets
    persistence.ts         bootstrap(): hydrate stores + subscribe to persist
  store/
    profileStore.ts        single profile state + actions
    linksStore.ts          links + sections CRUD/reorder/clicks
    analyticsStore.ts      view/click counters + derived stats
    discoveryStore.ts      seeded wallets + search + follow
__tests__/                 (co-located alternative: *.test.ts next to source)
jest.config.js
jest.setup.js
```

Tests live next to source as `*.test.ts` (e.g. `src/store/profileStore.test.ts`).

---

## Task 0: Project scaffolding & tooling

**Files:**
- Create: project via `create-expo-app` (generates `app/`, `package.json`, `tsconfig.json`, etc.)
- Create: `jest.config.js`, `jest.setup.js`
- Modify: `package.json` (test script)

- [ ] **Step 1: Scaffold the Expo app in the current directory**

The working directory `/Volumes/SATECHI - 1TB/Archives/me/tapp` already contains `docs/` and `.git`. Scaffold into it:

```bash
npx create-expo-app@latest . --template default
```

If the CLI refuses because the directory is non-empty, scaffold into a temp dir and move files in:

```bash
npx create-expo-app@latest /tmp/lw-scaffold --template default
cp -R /tmp/lw-scaffold/. .
rm -rf /tmp/lw-scaffold
```

Expected: `app/`, `package.json`, `tsconfig.json`, `app.json` now exist. The default template uses Expo Router with a tabs example.

- [ ] **Step 2: Install runtime + dev dependencies**

```bash
npx expo install zustand @react-native-async-storage/async-storage react-native-reanimated react-native-gesture-handler expo-image-picker expo-clipboard expo-sharing react-native-view-shot react-native-qrcode-svg react-native-svg react-native-draggable-flatlist @expo-google-fonts/poppins expo-font
npm install --save-dev jest jest-expo @testing-library/react-native @types/jest react-test-renderer
```

Expected: all install without peer-dependency errors.

- [ ] **Step 3: Configure Jest**

Create `jest.config.js`:

```js
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|react-native-reanimated|@react-native-async-storage/.*|react-native-draggable-flatlist|zustand))',
  ],
  testMatch: ['**/*.test.ts', '**/*.test.tsx'],
}
```

Create `jest.setup.js`:

```js
/* global jest */
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
)
```

- [ ] **Step 4: Add the test script**

In `package.json`, add to `"scripts"`:

```json
"test": "jest"
```

- [ ] **Step 5: Write a smoke test**

Create `src/smoke.test.ts`:

```ts
describe('toolchain', () => {
  it('runs typescript tests', () => {
    expect(1 + 1).toBe(2)
  })
})
```

- [ ] **Step 6: Run the smoke test**

Run: `npm test -- src/smoke.test.ts`
Expected: PASS (1 test passed).

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: scaffold Expo app and configure Jest"
```

---

## Task 1: Core types

**Files:**
- Create: `src/types/index.ts`

Types are declarations with no runtime behavior, so this task has no test of its own — consuming tasks (stores, services) exercise them via the compiler.

- [ ] **Step 1: Create the types file**

```ts
// src/types/index.ts
export type ProfileStatus = 'open' | 'freelance' | 'unavailable'
export type ThemeName = 'light' | 'dark' | 'glass' | 'minimal'
export type AvatarShape = 'circle' | 'square' | 'rounded'
export type LinkCategory = 'social' | 'portfolio' | 'contact' | 'custom'

export type Profile = {
  id: string
  name: string
  username: string
  bio: string
  avatar: string
  tags: string[]
  status: ProfileStatus
  theme: ThemeName
  accentColor: string
  avatarShape: AvatarShape
  pinnedLinkId: string | null
  createdAt: string
}

export type Link = {
  id: string
  category: LinkCategory
  platform: string
  label: string
  url: string
  icon: string
  active: boolean
  clicks: number
  order: number
  section: string | null
}

export type Section = {
  id: string
  title: string
  order: number
}

export type Analytics = {
  profileViews: number
  lastViewedAt: string | null
  linkClicks: Record<string, number>
}

export type SampleWallet = {
  profile: Profile
  links: Link[]
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors (warnings about unused files are fine; there should be no type errors in this file).

- [ ] **Step 3: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: add core domain types"
```

---

## Task 2: Theme tokens + provider

**Files:**
- Create: `src/theme/tokens.ts`
- Create: `src/theme/ThemeProvider.tsx`
- Test: `src/theme/tokens.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/theme/tokens.test.ts
import { themes, DEFAULT_ACCENT, getTokens } from './tokens'

describe('theme tokens', () => {
  it('exposes all four theme variants', () => {
    expect(Object.keys(themes).sort()).toEqual(['dark', 'glass', 'light', 'minimal'])
  })

  it('light theme matches the locked reference tokens', () => {
    const t = themes.light
    expect(t.background).toBe('#E9E9E9')
    expect(t.surface).toBe('#FFFFFF')
    expect(t.buttonBg).toBe('#1A1A1A')
    expect(t.accent).toBe('#C5F24A')
    expect(t.cardRadius).toBe(22)
  })

  it('default accent is lime', () => {
    expect(DEFAULT_ACCENT).toBe('#C5F24A')
  })

  it('getTokens overrides accent with the profile accent color', () => {
    const t = getTokens('light', '#FF0000')
    expect(t.accent).toBe('#FF0000')
    expect(t.background).toBe('#E9E9E9')
  })

  it('getTokens falls back to light for an unknown theme name', () => {
    // @ts-expect-error testing runtime fallback
    expect(getTokens('nope', undefined).background).toBe('#E9E9E9')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/theme/tokens.test.ts`
Expected: FAIL with "Cannot find module './tokens'".

- [ ] **Step 3: Write the implementation**

```ts
// src/theme/tokens.ts
import { ThemeName } from '../types'

export type ThemeTokens = {
  background: string
  surface: string
  textPrimary: string
  textSecondary: string
  buttonBg: string
  buttonText: string
  accent: string
  border: string
  cardRadius: number
}

export const DEFAULT_ACCENT = '#C5F24A'

export const themes: Record<ThemeName, ThemeTokens> = {
  light: {
    background: '#E9E9E9',
    surface: '#FFFFFF',
    textPrimary: '#1A1A1A',
    textSecondary: '#888888',
    buttonBg: '#1A1A1A',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: '#F0F0F0',
    cardRadius: 22,
  },
  dark: {
    background: '#0C0C12',
    surface: '#16161D',
    textPrimary: '#FFFFFF',
    textSecondary: '#9A9AA8',
    buttonBg: '#FFFFFF',
    buttonText: '#1A1A1A',
    accent: DEFAULT_ACCENT,
    border: 'rgba(255,255,255,0.08)',
    cardRadius: 22,
  },
  glass: {
    background: '#1A1B22',
    surface: 'rgba(255,255,255,0.06)',
    textPrimary: '#FFFFFF',
    textSecondary: '#B8B8C8',
    buttonBg: 'rgba(255,255,255,0.12)',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: 'rgba(255,255,255,0.12)',
    cardRadius: 24,
  },
  minimal: {
    background: '#FFFFFF',
    surface: '#FAFAFA',
    textPrimary: '#111111',
    textSecondary: '#777777',
    buttonBg: '#111111',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: '#EDEDED',
    cardRadius: 16,
  },
}

export function getTokens(theme: ThemeName, accentColor?: string): ThemeTokens {
  const base = themes[theme] ?? themes.light
  return accentColor ? { ...base, accent: accentColor } : { ...base }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/theme/tokens.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 5: Write the ThemeProvider**

```tsx
// src/theme/ThemeProvider.tsx
import React, { createContext, useContext } from 'react'
import { ThemeName } from '../types'
import { getTokens, ThemeTokens, DEFAULT_ACCENT } from './tokens'

const ThemeContext = createContext<ThemeTokens>(getTokens('light', DEFAULT_ACCENT))

export function ThemeProvider({
  theme = 'light',
  accentColor = DEFAULT_ACCENT,
  children,
}: {
  theme?: ThemeName
  accentColor?: string
  children: React.ReactNode
}) {
  const tokens = getTokens(theme, accentColor)
  return <ThemeContext.Provider value={tokens}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeTokens {
  return useContext(ThemeContext)
}
```

- [ ] **Step 6: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add src/theme/tokens.ts src/theme/tokens.test.ts src/theme/ThemeProvider.tsx
git commit -m "feat: add theme tokens and provider"
```

---

## Task 3: Platform registry

**Files:**
- Create: `src/theme/platforms.ts`
- Test: `src/theme/platforms.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/theme/platforms.test.ts
import { platforms, getPlatform, buildPlatformUrl } from './platforms'

describe('platform registry', () => {
  it('includes key social, portfolio, and contact platforms', () => {
    expect(platforms.instagram.category).toBe('social')
    expect(platforms.website.category).toBe('portfolio')
    expect(platforms.email.category).toBe('contact')
  })

  it('each platform has a color and icon', () => {
    for (const key of Object.keys(platforms)) {
      expect(platforms[key].color).toMatch(/^#/)
      expect(platforms[key].icon.length).toBeGreaterThan(0)
    }
  })

  it('getPlatform returns the custom fallback for unknown keys', () => {
    expect(getPlatform('totally-unknown').category).toBe('custom')
  })

  it('buildPlatformUrl applies the template for a handle', () => {
    expect(buildPlatformUrl('instagram', 'robertfox')).toBe('https://instagram.com/robertfox')
  })

  it('buildPlatformUrl handles email, phone, and whatsapp specially', () => {
    expect(buildPlatformUrl('email', 'a@b.com')).toBe('mailto:a@b.com')
    expect(buildPlatformUrl('phone', '+15551234')).toBe('tel:+15551234')
    expect(buildPlatformUrl('whatsapp', '+15551234')).toBe('https://wa.me/15551234')
  })

  it('buildPlatformUrl returns a full URL unchanged for website/custom', () => {
    expect(buildPlatformUrl('website', 'https://robertfox.com')).toBe('https://robertfox.com')
    expect(buildPlatformUrl('custom', 'robertfox.com')).toBe('https://robertfox.com')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/theme/platforms.test.ts`
Expected: FAIL with "Cannot find module './platforms'".

- [ ] **Step 3: Write the implementation**

```ts
// src/theme/platforms.ts
import { LinkCategory } from '../types'

export type PlatformDef = {
  key: string
  label: string
  category: LinkCategory
  color: string
  icon: string // emoji placeholder; replaced with SVG component map in a UI phase
  /** {h} is replaced with the user's handle/value */
  template: string
}

export const platforms: Record<string, PlatformDef> = {
  instagram: { key: 'instagram', label: 'Instagram', category: 'social', color: '#E1306C', icon: '📷', template: 'https://instagram.com/{h}' },
  linkedin: { key: 'linkedin', label: 'LinkedIn', category: 'social', color: '#0A66C2', icon: '💼', template: 'https://linkedin.com/in/{h}' },
  twitter: { key: 'twitter', label: 'X / Twitter', category: 'social', color: '#1A1A1A', icon: '𝕏', template: 'https://x.com/{h}' },
  tiktok: { key: 'tiktok', label: 'TikTok', category: 'social', color: '#000000', icon: '🎵', template: 'https://tiktok.com/@{h}' },
  youtube: { key: 'youtube', label: 'YouTube', category: 'social', color: '#FF0000', icon: '▶️', template: 'https://youtube.com/@{h}' },
  github: { key: 'github', label: 'GitHub', category: 'social', color: '#181717', icon: '🐙', template: 'https://github.com/{h}' },
  behance: { key: 'behance', label: 'Behance', category: 'social', color: '#1769FF', icon: '🅱️', template: 'https://behance.net/{h}' },
  dribbble: { key: 'dribbble', label: 'Dribbble', category: 'social', color: '#EA4C89', icon: '🏀', template: 'https://dribbble.com/{h}' },

  website: { key: 'website', label: 'Website', category: 'portfolio', color: '#1A1A1A', icon: '🔗', template: '{h}' },
  notion: { key: 'notion', label: 'Notion', category: 'portfolio', color: '#000000', icon: '📝', template: '{h}' },
  figma: { key: 'figma', label: 'Figma', category: 'portfolio', color: '#F24E1E', icon: '🎨', template: '{h}' },
  appstore: { key: 'appstore', label: 'App Store', category: 'portfolio', color: '#0D96F6', icon: '🍎', template: '{h}' },
  googleplay: { key: 'googleplay', label: 'Google Play', category: 'portfolio', color: '#01875F', icon: '🤖', template: '{h}' },

  email: { key: 'email', label: 'Email', category: 'contact', color: '#EA4335', icon: '✉️', template: 'mailto:{h}' },
  whatsapp: { key: 'whatsapp', label: 'WhatsApp', category: 'contact', color: '#25D366', icon: '💬', template: 'https://wa.me/{h}' },
  telegram: { key: 'telegram', label: 'Telegram', category: 'contact', color: '#26A5E4', icon: '📨', template: 'https://t.me/{h}' },
  phone: { key: 'phone', label: 'Phone', category: 'contact', color: '#34B7F1', icon: '📞', template: 'tel:{h}' },
}

const CUSTOM_FALLBACK: PlatformDef = {
  key: 'custom', label: 'Custom', category: 'custom', color: '#888888', icon: '🔗', template: '{h}',
}

export function getPlatform(key: string): PlatformDef {
  return platforms[key] ?? CUSTOM_FALLBACK
}

function ensureProtocol(value: string): string {
  if (/^https?:\/\//i.test(value)) return value
  return `https://${value}`
}

export function buildPlatformUrl(key: string, value: string): string {
  const v = value.trim()
  switch (key) {
    case 'email':
      return `mailto:${v}`
    case 'phone':
      return `tel:${v}`
    case 'whatsapp':
      return `https://wa.me/${v.replace(/[^\d]/g, '')}`
    case 'website':
    case 'notion':
    case 'figma':
    case 'appstore':
    case 'googleplay':
    case 'custom':
      return ensureProtocol(v)
    default: {
      const def = getPlatform(key)
      return def.template.replace('{h}', v.replace(/^@/, ''))
    }
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/theme/platforms.test.ts`
Expected: PASS (6 tests).

- [ ] **Step 5: Commit**

```bash
git add src/theme/platforms.ts src/theme/platforms.test.ts
git commit -m "feat: add platform registry with url builder"
```

---

## Task 4: Validation service

**Files:**
- Create: `src/services/validation.ts`
- Test: `src/services/validation.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/services/validation.test.ts
import { validateUrl, validateUsername } from './validation'

describe('validateUrl', () => {
  it('accepts http and https urls', () => {
    expect(validateUrl('https://x.com').valid).toBe(true)
    expect(validateUrl('http://x.com/a/b').valid).toBe(true)
  })
  it('accepts mailto and tel schemes', () => {
    expect(validateUrl('mailto:a@b.com').valid).toBe(true)
    expect(validateUrl('tel:+15551234').valid).toBe(true)
  })
  it('rejects empty or malformed values with a message', () => {
    expect(validateUrl('').valid).toBe(false)
    const r = validateUrl('not a url')
    expect(r.valid).toBe(false)
    if (!r.valid) expect(r.error.length).toBeGreaterThan(0)
  })
})

describe('validateUsername', () => {
  const taken = ['robertfox', 'janedoe']
  it('accepts a valid, available username', () => {
    expect(validateUsername('newuser', taken).valid).toBe(true)
  })
  it('rejects too-short usernames', () => {
    expect(validateUsername('ab', taken).valid).toBe(false)
  })
  it('rejects illegal characters', () => {
    expect(validateUsername('bad name!', taken).valid).toBe(false)
  })
  it('rejects taken usernames case-insensitively', () => {
    expect(validateUsername('RobertFox', taken).valid).toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/services/validation.test.ts`
Expected: FAIL with "Cannot find module './validation'".

- [ ] **Step 3: Write the implementation**

```ts
// src/services/validation.ts
export type ValidationResult = { valid: true } | { valid: false; error: string }

const ok: ValidationResult = { valid: true }

export function validateUrl(value: string): ValidationResult {
  const v = (value ?? '').trim()
  if (!v) return { valid: false, error: 'URL is required' }
  if (/^(mailto:|tel:)/i.test(v)) return ok
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    if (!u.hostname.includes('.')) return { valid: false, error: 'Enter a valid URL' }
    return ok
  } catch {
    return { valid: false, error: 'Enter a valid URL' }
  }
}

export function validateUsername(value: string, taken: string[]): ValidationResult {
  const v = (value ?? '').trim()
  if (v.length < 3) return { valid: false, error: 'Username must be at least 3 characters' }
  if (!/^[a-z0-9_.]+$/i.test(v)) return { valid: false, error: 'Use only letters, numbers, _ and .' }
  if (taken.some((t) => t.toLowerCase() === v.toLowerCase()))
    return { valid: false, error: 'That username is taken' }
  return ok
}
```

> Note: `URL` is available in the Hermes/JSC runtime and in Node's Jest environment. No polyfill needed.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/services/validation.test.ts`
Expected: PASS (7 tests).

- [ ] **Step 5: Commit**

```bash
git add src/services/validation.ts src/services/validation.test.ts
git commit -m "feat: add url and username validation"
```

---

## Task 5: Storage service + debounce

**Files:**
- Create: `src/services/storage.ts`
- Create: `src/services/debounce.ts`
- Test: `src/services/storage.test.ts`
- Test: `src/services/debounce.test.ts`

- [ ] **Step 1: Write the failing debounce test**

```ts
// src/services/debounce.test.ts
import { debounce } from './debounce'

jest.useFakeTimers()

describe('debounce', () => {
  it('calls the function once after the delay', () => {
    const fn = jest.fn()
    const d = debounce(fn, 100)
    d('a'); d('b'); d('c')
    expect(fn).not.toHaveBeenCalled()
    jest.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('c')
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- src/services/debounce.test.ts`
Expected: FAIL "Cannot find module './debounce'".

- [ ] **Step 3: Implement debounce**

```ts
// src/services/debounce.ts
export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: A) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}
```

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- src/services/debounce.test.ts`
Expected: PASS (1 test).

- [ ] **Step 5: Write the failing storage test**

```ts
// src/services/storage.test.ts
import AsyncStorage from '@react-native-async-storage/async-storage'
import { loadJSON, saveJSON, StorageKeys } from './storage'

beforeEach(async () => {
  await AsyncStorage.clear()
})

describe('storage', () => {
  it('returns the fallback when no value is stored', async () => {
    const result = await loadJSON(StorageKeys.profile, null)
    expect(result).toBeNull()
  })

  it('round-trips a saved value', async () => {
    await saveJSON(StorageKeys.analytics, { profileViews: 3, lastViewedAt: null, linkClicks: {} })
    const result = await loadJSON(StorageKeys.analytics, { profileViews: 0, lastViewedAt: null, linkClicks: {} })
    expect(result.profileViews).toBe(3)
  })

  it('returns the fallback when stored JSON is corrupt', async () => {
    await AsyncStorage.setItem(StorageKeys.links, 'not json{')
    const result = await loadJSON(StorageKeys.links, [])
    expect(result).toEqual([])
  })
})
```

- [ ] **Step 6: Run to verify it fails**

Run: `npm test -- src/services/storage.test.ts`
Expected: FAIL "Cannot find module './storage'".

- [ ] **Step 7: Implement storage**

```ts
// src/services/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage'

export const StorageKeys = {
  profile: 'lw:profile',
  links: 'lw:links',
  sections: 'lw:sections',
  analytics: 'lw:analytics',
  follows: 'lw:follows',
} as const

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export async function saveJSON(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value))
  } catch {
    // best-effort; local persistence failures must not crash the app
  }
}
```

- [ ] **Step 8: Run to verify it passes**

Run: `npm test -- src/services/storage.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 9: Commit**

```bash
git add src/services/storage.ts src/services/storage.test.ts src/services/debounce.ts src/services/debounce.test.ts
git commit -m "feat: add async storage service and debounce util"
```

---

## Task 6: Profile store

**Files:**
- Create: `src/store/profileStore.ts`
- Test: `src/store/profileStore.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/store/profileStore.test.ts
import { useProfileStore } from './profileStore'
import { Profile } from '../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '',
  tags: ['design'], status: 'open', theme: 'light', accentColor: '#C5F24A',
  avatarShape: 'circle', pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

beforeEach(() => {
  useProfileStore.setState({ profile: null })
})

describe('profileStore', () => {
  it('starts with no profile', () => {
    expect(useProfileStore.getState().profile).toBeNull()
  })

  it('sets a profile', () => {
    useProfileStore.getState().setProfile(sample)
    expect(useProfileStore.getState().profile?.username).toBe('robertfox')
  })

  it('updates profile fields without dropping others', () => {
    useProfileStore.getState().setProfile(sample)
    useProfileStore.getState().updateProfile({ bio: 'Founder' })
    const p = useProfileStore.getState().profile!
    expect(p.bio).toBe('Founder')
    expect(p.name).toBe('Robert Fox')
  })

  it('sets status, theme, accent, and avatar shape', () => {
    useProfileStore.getState().setProfile(sample)
    useProfileStore.getState().setStatus('freelance')
    useProfileStore.getState().setTheme('dark')
    useProfileStore.getState().setAccentColor('#FF0000')
    useProfileStore.getState().setAvatarShape('rounded')
    const p = useProfileStore.getState().profile!
    expect(p.status).toBe('freelance')
    expect(p.theme).toBe('dark')
    expect(p.accentColor).toBe('#FF0000')
    expect(p.avatarShape).toBe('rounded')
  })

  it('pins a link', () => {
    useProfileStore.getState().setProfile(sample)
    useProfileStore.getState().setPinnedLink('l9')
    expect(useProfileStore.getState().profile!.pinnedLinkId).toBe('l9')
  })

  it('update is a no-op when there is no profile', () => {
    useProfileStore.getState().updateProfile({ bio: 'x' })
    expect(useProfileStore.getState().profile).toBeNull()
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- src/store/profileStore.test.ts`
Expected: FAIL "Cannot find module './profileStore'".

- [ ] **Step 3: Implement the store**

```ts
// src/store/profileStore.ts
import { create } from 'zustand'
import { Profile, ProfileStatus, ThemeName, AvatarShape } from '../types'

type ProfileState = {
  profile: Profile | null
  setProfile: (p: Profile) => void
  updateProfile: (patch: Partial<Profile>) => void
  setStatus: (status: ProfileStatus) => void
  setTheme: (theme: ThemeName) => void
  setAccentColor: (color: string) => void
  setAvatarShape: (shape: AvatarShape) => void
  setPinnedLink: (linkId: string | null) => void
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (p) => set({ profile: p }),
  updateProfile: (patch) =>
    set((s) => (s.profile ? { profile: { ...s.profile, ...patch } } : s)),
  setStatus: (status) =>
    set((s) => (s.profile ? { profile: { ...s.profile, status } } : s)),
  setTheme: (theme) =>
    set((s) => (s.profile ? { profile: { ...s.profile, theme } } : s)),
  setAccentColor: (accentColor) =>
    set((s) => (s.profile ? { profile: { ...s.profile, accentColor } } : s)),
  setAvatarShape: (avatarShape) =>
    set((s) => (s.profile ? { profile: { ...s.profile, avatarShape } } : s)),
  setPinnedLink: (pinnedLinkId) =>
    set((s) => (s.profile ? { profile: { ...s.profile, pinnedLinkId } } : s)),
}))
```

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- src/store/profileStore.test.ts`
Expected: PASS (6 tests).

- [ ] **Step 5: Commit**

```bash
git add src/store/profileStore.ts src/store/profileStore.test.ts
git commit -m "feat: add profile store"
```

---

## Task 7: Links store

**Files:**
- Create: `src/store/linksStore.ts`
- Test: `src/store/linksStore.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/store/linksStore.test.ts
import { useLinksStore } from './linksStore'

beforeEach(() => {
  useLinksStore.setState({ links: [], sections: [] })
})

function addBasic(label = 'IG') {
  useLinksStore.getState().addLink({
    category: 'social', platform: 'instagram', label, url: 'https://instagram.com/x',
    icon: 'instagram', section: null,
  })
}

describe('linksStore', () => {
  it('adds a link with generated id, order, active=true, clicks=0', () => {
    addBasic()
    const link = useLinksStore.getState().links[0]
    expect(link.id).toBeTruthy()
    expect(link.order).toBe(0)
    expect(link.active).toBe(true)
    expect(link.clicks).toBe(0)
  })

  it('assigns incrementing order to new links', () => {
    addBasic('a'); addBasic('b')
    const [a, b] = useLinksStore.getState().links
    expect(a.order).toBe(0)
    expect(b.order).toBe(1)
  })

  it('edits a link', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().updateLink(id, { label: 'New' })
    expect(useLinksStore.getState().links[0].label).toBe('New')
  })

  it('deletes a link', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().deleteLink(id)
    expect(useLinksStore.getState().links).toHaveLength(0)
  })

  it('toggles active', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().toggleActive(id)
    expect(useLinksStore.getState().links[0].active).toBe(false)
  })

  it('increments clicks', () => {
    addBasic()
    const id = useLinksStore.getState().links[0].id
    useLinksStore.getState().incrementClicks(id)
    useLinksStore.getState().incrementClicks(id)
    expect(useLinksStore.getState().links[0].clicks).toBe(2)
  })

  it('reorders links and rewrites order fields', () => {
    addBasic('a'); addBasic('b'); addBasic('c')
    const ids = useLinksStore.getState().links.map((l) => l.id)
    // move last to first
    useLinksStore.getState().reorder([ids[2], ids[0], ids[1]])
    const after = useLinksStore.getState().links
    expect(after.map((l) => l.label)).toEqual(['c', 'a', 'b'])
    expect(after.map((l) => l.order)).toEqual([0, 1, 2])
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- src/store/linksStore.test.ts`
Expected: FAIL "Cannot find module './linksStore'".

- [ ] **Step 3: Implement the store**

```ts
// src/store/linksStore.ts
import { create } from 'zustand'
import { Link, Section } from '../types'

let counter = 0
function genId(prefix: string): string {
  counter += 1
  return `${prefix}_${counter}_${counter * 7 + 13}`
}

type NewLink = Omit<Link, 'id' | 'order' | 'active' | 'clicks'>

type LinksState = {
  links: Link[]
  sections: Section[]
  addLink: (input: NewLink) => void
  updateLink: (id: string, patch: Partial<Link>) => void
  deleteLink: (id: string) => void
  toggleActive: (id: string) => void
  incrementClicks: (id: string) => void
  reorder: (orderedIds: string[]) => void
}

export const useLinksStore = create<LinksState>((set) => ({
  links: [],
  sections: [],
  addLink: (input) =>
    set((s) => ({
      links: [
        ...s.links,
        { ...input, id: genId('lnk'), order: s.links.length, active: true, clicks: 0 },
      ],
    })),
  updateLink: (id, patch) =>
    set((s) => ({ links: s.links.map((l) => (l.id === id ? { ...l, ...patch } : l)) })),
  deleteLink: (id) => set((s) => ({ links: s.links.filter((l) => l.id !== id) })),
  toggleActive: (id) =>
    set((s) => ({ links: s.links.map((l) => (l.id === id ? { ...l, active: !l.active } : l)) })),
  incrementClicks: (id) =>
    set((s) => ({ links: s.links.map((l) => (l.id === id ? { ...l, clicks: l.clicks + 1 } : l)) })),
  reorder: (orderedIds) =>
    set((s) => {
      const byId = new Map(s.links.map((l) => [l.id, l]))
      const next = orderedIds
        .map((id) => byId.get(id))
        .filter((l): l is Link => Boolean(l))
        .map((l, i) => ({ ...l, order: i }))
      return { links: next }
    }),
}))
```

> `genId` is deterministic-per-process (no `Date.now`/`Math.random`), which keeps tests stable. It is unique within a session, which is all local storage needs.

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- src/store/linksStore.test.ts`
Expected: PASS (7 tests).

- [ ] **Step 5: Commit**

```bash
git add src/store/linksStore.ts src/store/linksStore.test.ts
git commit -m "feat: add links store with crud, reorder, clicks"
```

---

## Task 8: Analytics store

**Files:**
- Create: `src/store/analyticsStore.ts`
- Test: `src/store/analyticsStore.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/store/analyticsStore.test.ts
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
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- src/store/analyticsStore.test.ts`
Expected: FAIL "Cannot find module './analyticsStore'".

- [ ] **Step 3: Implement the store**

```ts
// src/store/analyticsStore.ts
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
```

> `recordView` takes the timestamp as an argument (callers pass `new Date().toISOString()` at runtime) so the store stays pure and testable.

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- src/store/analyticsStore.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 5: Commit**

```bash
git add src/store/analyticsStore.ts src/store/analyticsStore.test.ts
git commit -m "feat: add analytics store"
```

---

## Task 9: Discovery store + seed data

**Files:**
- Create: `src/services/discoverySeed.ts`
- Create: `src/store/discoveryStore.ts`
- Test: `src/store/discoveryStore.test.ts`

- [ ] **Step 1: Create the seed data**

```ts
// src/services/discoverySeed.ts
import { SampleWallet } from '../types'

export const discoverySeed: SampleWallet[] = [
  {
    profile: {
      id: 's1', name: 'Bessie Cooper', username: 'bessie', bio: 'Product designer in LA',
      avatar: '', tags: ['design', 'product'], status: 'open', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's1l1', category: 'social', platform: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com/bessie', icon: 'dribbble', active: true, clicks: 0, order: 0, section: null },
    ],
  },
  {
    profile: {
      id: 's2', name: 'Julie Marsh', username: 'julie', bio: 'Frontend dev & freelancer',
      avatar: '', tags: ['dev', 'react'], status: 'freelance', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's2l1', category: 'social', platform: 'github', label: 'GitHub', url: 'https://github.com/julie', icon: 'github', active: true, clicks: 0, order: 0, section: null },
    ],
  },
  {
    profile: {
      id: 's3', name: 'Regina Vu', username: 'regina', bio: 'Marketing lead',
      avatar: '', tags: ['marketing', 'growth'], status: 'unavailable', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's3l1', category: 'social', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/regina', icon: 'linkedin', active: true, clicks: 0, order: 0, section: null },
    ],
  },
]
```

- [ ] **Step 2: Write the failing store test**

```ts
// src/store/discoveryStore.test.ts
import { useDiscoveryStore } from './discoveryStore'

beforeEach(() => {
  useDiscoveryStore.setState({ follows: [] })
})

describe('discoveryStore', () => {
  it('exposes the seeded wallets', () => {
    expect(useDiscoveryStore.getState().wallets().length).toBeGreaterThanOrEqual(3)
  })

  it('searches by username (case-insensitive)', () => {
    const r = useDiscoveryStore.getState().search('BESS')
    expect(r.map((w) => w.profile.username)).toContain('bessie')
  })

  it('searches by skill tag', () => {
    const r = useDiscoveryStore.getState().search('marketing')
    expect(r.map((w) => w.profile.username)).toContain('regina')
  })

  it('returns all wallets for an empty query', () => {
    expect(useDiscoveryStore.getState().search('').length).toBe(
      useDiscoveryStore.getState().wallets().length
    )
  })

  it('toggles follow state', () => {
    useDiscoveryStore.getState().toggleFollow('bessie')
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(true)
    useDiscoveryStore.getState().toggleFollow('bessie')
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(false)
  })
})
```

- [ ] **Step 3: Run to verify it fails**

Run: `npm test -- src/store/discoveryStore.test.ts`
Expected: FAIL "Cannot find module './discoveryStore'".

- [ ] **Step 4: Implement the store**

```ts
// src/store/discoveryStore.ts
import { create } from 'zustand'
import { SampleWallet } from '../types'
import { discoverySeed } from '../services/discoverySeed'

type DiscoveryState = {
  follows: string[]
  wallets: () => SampleWallet[]
  search: (query: string) => SampleWallet[]
  toggleFollow: (username: string) => void
  isFollowing: (username: string) => boolean
}

export const useDiscoveryStore = create<DiscoveryState>((set, get) => ({
  follows: [],
  wallets: () => discoverySeed,
  search: (query) => {
    const q = query.trim().toLowerCase()
    if (!q) return discoverySeed
    return discoverySeed.filter(
      (w) =>
        w.profile.username.toLowerCase().includes(q) ||
        w.profile.name.toLowerCase().includes(q) ||
        w.profile.tags.some((t) => t.toLowerCase().includes(q))
    )
  },
  toggleFollow: (username) =>
    set((s) => ({
      follows: s.follows.includes(username)
        ? s.follows.filter((u) => u !== username)
        : [...s.follows, username],
    })),
  isFollowing: (username) => get().follows.includes(username),
}))
```

- [ ] **Step 5: Run to verify it passes**

Run: `npm test -- src/store/discoveryStore.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 6: Commit**

```bash
git add src/services/discoverySeed.ts src/store/discoveryStore.ts src/store/discoveryStore.test.ts
git commit -m "feat: add discovery store with seed data and search"
```

---

## Task 10: Persistence wiring (hydrate + persist)

**Files:**
- Create: `src/services/persistence.ts`
- Test: `src/services/persistence.test.ts`

This wires stores to storage: `hydrateStores()` loads saved state into the stores on boot; `subscribePersistence()` writes changes back (debounced).

- [ ] **Step 1: Write the failing test**

```ts
// src/services/persistence.test.ts
import AsyncStorage from '@react-native-async-storage/async-storage'
import { hydrateStores, persistNow } from './persistence'
import { StorageKeys } from './storage'
import { useProfileStore } from '../store/profileStore'
import { useLinksStore } from '../store/linksStore'
import { useAnalyticsStore } from '../store/analyticsStore'
import { Profile } from '../types'

const sample: Profile = {
  id: 'p1', name: 'Robert', username: 'robertfox', bio: '', avatar: '', tags: [],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle',
  pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

beforeEach(async () => {
  await AsyncStorage.clear()
  useProfileStore.setState({ profile: null })
  useLinksStore.setState({ links: [], sections: [] })
  useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
})

describe('persistence', () => {
  it('persistNow writes current store state to storage', async () => {
    useProfileStore.getState().setProfile(sample)
    useAnalyticsStore.setState({ profileViews: 5, lastViewedAt: null, linkClicks: {} })
    await persistNow()
    const rawProfile = await AsyncStorage.getItem(StorageKeys.profile)
    const rawAnalytics = await AsyncStorage.getItem(StorageKeys.analytics)
    expect(JSON.parse(rawProfile!).username).toBe('robertfox')
    expect(JSON.parse(rawAnalytics!).profileViews).toBe(5)
  })

  it('hydrateStores loads saved state into the stores', async () => {
    useProfileStore.getState().setProfile(sample)
    await persistNow()
    // wipe in-memory state, then hydrate from storage
    useProfileStore.setState({ profile: null })
    await hydrateStores()
    expect(useProfileStore.getState().profile?.username).toBe('robertfox')
  })

  it('hydrateStores leaves defaults when storage is empty', async () => {
    await hydrateStores()
    expect(useProfileStore.getState().profile).toBeNull()
    expect(useLinksStore.getState().links).toEqual([])
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- src/services/persistence.test.ts`
Expected: FAIL "Cannot find module './persistence'".

- [ ] **Step 3: Implement persistence**

```ts
// src/services/persistence.ts
import { Profile, Link, Section, Analytics } from '../types'
import { loadJSON, saveJSON, StorageKeys } from './storage'
import { debounce } from './debounce'
import { useProfileStore } from '../store/profileStore'
import { useLinksStore } from '../store/linksStore'
import { useAnalyticsStore } from '../store/analyticsStore'
import { useDiscoveryStore } from '../store/discoveryStore'

export async function hydrateStores(): Promise<void> {
  const profile = await loadJSON<Profile | null>(StorageKeys.profile, null)
  const links = await loadJSON<Link[]>(StorageKeys.links, [])
  const sections = await loadJSON<Section[]>(StorageKeys.sections, [])
  const analytics = await loadJSON<Analytics>(StorageKeys.analytics, {
    profileViews: 0,
    lastViewedAt: null,
    linkClicks: {},
  })
  const follows = await loadJSON<string[]>(StorageKeys.follows, [])

  if (profile) useProfileStore.setState({ profile })
  useLinksStore.setState({ links, sections })
  useAnalyticsStore.setState({
    profileViews: analytics.profileViews,
    lastViewedAt: analytics.lastViewedAt,
    linkClicks: analytics.linkClicks,
  })
  useDiscoveryStore.setState({ follows })
}

export async function persistNow(): Promise<void> {
  const { profile } = useProfileStore.getState()
  const { links, sections } = useLinksStore.getState()
  const { profileViews, lastViewedAt, linkClicks } = useAnalyticsStore.getState()
  const { follows } = useDiscoveryStore.getState()

  await saveJSON(StorageKeys.profile, profile)
  await saveJSON(StorageKeys.links, links)
  await saveJSON(StorageKeys.sections, sections)
  await saveJSON(StorageKeys.analytics, { profileViews, lastViewedAt, linkClicks })
  await saveJSON(StorageKeys.follows, follows)
}

const debouncedPersist = debounce(() => {
  void persistNow()
}, 300)

/** Subscribe all stores so any change is persisted (debounced). Returns an unsubscribe fn. */
export function subscribePersistence(): () => void {
  const unsubs = [
    useProfileStore.subscribe(debouncedPersist),
    useLinksStore.subscribe(debouncedPersist),
    useAnalyticsStore.subscribe(debouncedPersist),
    useDiscoveryStore.subscribe(debouncedPersist),
  ]
  return () => unsubs.forEach((u) => u())
}
```

- [ ] **Step 4: Run to verify it passes**

Run: `npm test -- src/services/persistence.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/services/persistence.ts src/services/persistence.test.ts
git commit -m "feat: wire store hydration and persistence"
```

---

## Task 11: App boot wiring + full test run

**Files:**
- Modify: `app/_layout.tsx`
- Create/Modify: `app/index.tsx` (temporary boot screen, replaced in Phase 2)

- [ ] **Step 1: Wire hydration + persistence into the root layout**

Replace `app/_layout.tsx` with:

```tsx
// app/_layout.tsx
import { useEffect, useState } from 'react'
import { Stack } from 'expo-router'
import { hydrateStores, subscribePersistence } from '../src/services/persistence'

export default function RootLayout() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    hydrateStores().then(() => {
      unsubscribe = subscribePersistence()
      setReady(true)
    })
    return () => unsubscribe?.()
  }, [])

  if (!ready) return null

  return <Stack screenOptions={{ headerShown: false }} />
}
```

- [ ] **Step 2: Add a temporary boot screen**

Replace `app/index.tsx` with:

```tsx
// app/index.tsx
import { View, Text } from 'react-native'
import { useTheme } from '../src/theme/ThemeProvider'

export default function Index() {
  const t = useTheme()
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.background }}>
      <Text style={{ color: t.textPrimary, fontSize: 20, fontWeight: '700' }}>Link Wallet</Text>
      <Text style={{ color: t.textSecondary, marginTop: 8 }}>Foundation ready ✓</Text>
    </View>
  )
}
```

> If the default template created tab routes under `app/(tabs)/`, delete that folder for now — Phase 2 introduces the real navigation. Run: `rm -rf "app/(tabs)"` and remove any leftover example components the template added under `components/` that aren't imported.

- [ ] **Step 3: Type-check the whole project**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Run the full test suite**

Run: `npm test`
Expected: all suites pass — tokens (5), platforms (6), validation (7), debounce (1), storage (3), profileStore (6), linksStore (7), analyticsStore (4), discoveryStore (5), persistence (3), smoke (1). Total: 48 tests passing.

- [ ] **Step 5: Sanity-boot the app (manual, optional but recommended)**

Run: `npx expo start` and open in a simulator/Expo Go. Expected: a centered "Link Wallet / Foundation ready ✓" screen on a light-gray background.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: wire app boot with hydration and theme"
```

---

## Self-Review (completed during planning)

**Spec coverage (Phase 1 scope = spec Sections 3, 4, 6, 7, 9, 12 foundations):**
- §3 design tokens → Task 2 ✓
- §4 layering (store/services/theme) → Tasks 2–10 ✓
- §6 data models → Task 1 ✓
- §7 platform registry → Task 3 ✓
- §9 persistence/hydration → Tasks 5, 10, 11 ✓
- §12 testing (stores + services test-first) → every task ✓
- Validation (§8.1/§8.3 dependency) → Task 4 ✓
- Discovery seed (§8.8 dependency) → Task 9 ✓

Out of Phase 1 (deferred to their phases): UI components, screens, deep-link service, share service, image export, Reanimated motion. These are intentionally not here.

**Placeholder scan:** No TBD/TODO; every code step has complete code; every command has expected output.

**Type consistency:** `Profile`, `Link`, `Section`, `Analytics`, `SampleWallet` from Task 1 used consistently. Store method names (`setProfile`, `addLink`, `reorder`, `recordView`, `recordLinkClick`, `topLinkId`, `toggleFollow`, `isFollowing`) match between tests and implementations. `StorageKeys` keys consistent across storage/persistence. `getTokens(theme, accentColor)` signature consistent.
