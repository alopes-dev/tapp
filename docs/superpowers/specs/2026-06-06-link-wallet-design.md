# Link Wallet — Design Spec

**Date:** 2026-06-06
**Status:** Approved (brainstorming)
**Scope:** Full V1 (all 8 feature areas), built in internal phases.

---

## 1. Overview

Link Wallet is a mobile-first professional identity app (a "digital business card"). Users create one wallet — profile + a set of organized links — and share it via QR code, deep link, copyable URL, native share sheet, or an exported image card.

**V1 is fully local — no backend, no account required.** All data lives on-device in AsyncStorage. Per the chosen sharing model:

- The **public profile view**, **QR code**, and **deep link** (`wallet://u/[username]`) all resolve to the user's **own local profile** (self-preview / demo).
- **Discovery** shows a **seeded list of mock sample wallets** bundled with the app.

A real backend (cross-device sharing, live discovery) is a future cycle and out of scope here.

---

## 2. Tech Stack

- React Native + Expo (latest stable SDK)
- Expo Router (file-based navigation)
- Zustand (global state)
- AsyncStorage (local persistence)
- react-native-reanimated (animations/transitions)
- expo-image-picker (avatar)
- expo-clipboard (copy link)
- expo-sharing (native share sheet)
- react-native-view-shot (export profile as image)
- react-native-qrcode-svg (QR generation)
- react-native-draggable-flatlist (drag-to-reorder links)
- @expo-google-fonts/poppins (typography)
- Jest + React Native Testing Library (testing)

---

## 3. Visual Design Tokens (LOCKED)

Default look follows the provided reference image: light, clean, lime-accented.

| Token | Value |
|---|---|
| Background | `#E9E9E9` (light gray) |
| Surface / cards | `#FFFFFF`, border-radius ~22px, soft shadow |
| Primary button | `#1A1A1A` black pill, white text |
| Accent | `#C5F24A` lime-green neon (toggles, FAB plus, progress dots, highlight pills) |
| Text primary | `#1A1A1A` |
| Text secondary | gray (~`#888`) |
| Typography | Poppins — 700/800 headings, 400/500 body |
| Avatars | circular (default; also square/rounded per `avatarShape`) |
| Bottom nav | white pill bar, 5 slots, dark circular center FAB with lime "+" |

The **light** theme = these tokens. **Dark**, **Glass**, **Minimal** are alternate token sets selectable in the profile editor. `accentColor` is user-overridable. No component hardcodes color — all read from `useTheme()`.

---

## 4. Architecture

Clean separation; each layer testable in isolation.

```
/store        Zustand stores (state + actions, no UI, no side effects)
  profileStore, linksStore, analyticsStore, discoveryStore
/services     side-effect modules (pure functions where possible)
  storage     AsyncStorage read/write + hydration + debounced persist
  share       QR payload, clipboard, native share, image export
  deeplink    parse/build wallet://u/[username]
  validation  URL + username validation
/theme        design tokens, theme variants, platform registry, useTheme()
  platforms.ts  platform key -> brand color, icon, URL template, validator
/components   presentational UI
  Card, PillButton, LinkRow, PlatformIcon, StatusBadge, TabBar (center FAB),
  Avatar, EmptyState, TagChip
/features     screen-level composition consumed by app/ router files
```

**Principle:** stores hold state, services hold side effects, components are dumb/presentational. TDD tests stores + services directly (fast, no render); components get lighter render/interaction tests.

---

## 5. Navigation Map (Expo Router)

```
app/
  (tabs)/
    index.tsx          My Wallet (home)
    analytics.tsx      Stats
    discover.tsx       Discover feed
    settings.tsx       Settings
  profile/
    edit.tsx           Edit profile
    preview.tsx        Public preview
  share/
    index.tsx          Share modal (QR + link + export)
  u/
    [username].tsx     Public profile view (deep link target)
  onboarding/
    index.tsx          Welcome
    setup.tsx          Profile setup
```

- The center FAB in the tab bar opens the Add-Link flow.
- First launch with no stored profile → redirect to `onboarding`.
- Deep link `wallet://u/[username]` → `u/[username]`; unknown username → "wallet not found" screen.

---

## 6. Data Models

```typescript
type Profile = {
  id: string
  name: string
  username: string
  bio: string
  avatar: string            // local URI from image-picker (or base64)
  tags: string[]
  status: 'open' | 'freelance' | 'unavailable'
  theme: 'dark' | 'light' | 'glass' | 'minimal'   // default 'light'
  accentColor: string        // default '#C5F24A'
  avatarShape: 'circle' | 'square' | 'rounded'     // default 'circle'
  pinnedLinkId: string | null
  createdAt: string
}

type Link = {
  id: string
  category: 'social' | 'portfolio' | 'contact' | 'custom'
  platform: string           // key into platform registry
  label: string
  url: string
  icon: string               // emoji or platform key
  active: boolean
  clicks: number
  order: number
  section: string | null
}

type Section = {
  id: string
  title: string
  order: number
}

type Analytics = {
  profileViews: number
  lastViewedAt: string | null
  linkClicks: Record<string, number>   // linkId -> count
}
```

**Single profile per device** (one wallet).

---

## 7. Platform Registry

`/theme/platforms.ts` maps each platform to brand color, icon, URL template, and validator:

- **Social:** Instagram, LinkedIn, X/Twitter, TikTok, YouTube, GitHub, Behance, Dribbble
- **Portfolio:** Personal website, Notion, Figma, App Store, Google Play
- **Contact:** Email (`mailto:`), WhatsApp (`https://wa.me/...`), Telegram, Phone (`tel:`)
- **Custom:** any URL with custom label + emoji icon

---

## 8. Feature Specifications

### 8.1 Onboarding
Welcome screen → setup. Username availability check (local format + uniqueness vs seeded names). Name, bio, avatar upload (image-picker, graceful permission-denial handling). Skill-tag selection. Status picker (open / freelance / unavailable). Completing setup writes the profile and routes to My Wallet.

### 8.2 My Wallet (Home)
Profile card (avatar, name, username, bio, status badge). Pinned link shown prominently. Links grouped by section (Social / Portfolio / Contact / Custom), each row: platform icon, label, URL, click counter. Drag-to-reorder (draggable-flatlist). Add / Edit / Delete actions. Status toggle. Empty state when no links.

### 8.3 Link Types & Add/Edit
Add-Link flow (opened from FAB): search/browse platforms ("Most Popular" row), pick platform → enter handle/URL → label. Custom links allow free URL + label + emoji. URL validation before save. Edit and delete existing links.

### 8.4 Profile Editor
Inline edit of all profile fields. Theme picker (Dark/Light/Glass/Minimal). Accent color selector. Avatar shape (Circle/Square/Rounded). **Live preview** of the public card while editing.

### 8.5 Public Profile View
Rendered as a premium card (the "received business card" moment). Avatar, name, bio, tags, status, all active links tappable (`Linking.openURL`). "Create my own Wallet" CTA at bottom. Reachable via deep link; in V1 resolves to the local profile.

### 8.6 Share Flow
Share modal: QR code from the deep link, copy link to clipboard, native share sheet, download profile as image (view-shot). NFC bump placeholder labeled "Coming soon".

### 8.7 Analytics
Local counters: total profile views, per-link clicks. Stats screen: total views, top link, last viewed. View count bumps on public/preview render; click count bumps on link tap.

### 8.8 Discovery
Seeded list of mock sample wallets. Search by username or skill tag. Follow/Save wallet (stored locally).

---

## 9. Persistence & Data Flow

- On app start, `storage.hydrate()` loads all stores from AsyncStorage into Zustand.
- A store subscription persists changes back to AsyncStorage (debounced).
- Everything functions fully offline.
- Discovery seed data is bundled in-app and merged with locally-saved follows.

---

## 10. Error & Empty States

- Empty states are illustrated and actionable (e.g. no links → card + "Add your first link" CTA), never bare text.
- URL validation on link add/edit; inline error messaging.
- Username validation: format + uniqueness (local).
- Image-picker permission denial handled gracefully (fallback, no crash).
- Deep link to unknown username → friendly "wallet not found" screen.

---

## 11. Motion (Reanimated)

- Staggered reveal on list items (links, discovery).
- Spring animations on card interactions and FAB.
- Snappy transitions throughout; sharing flow reachable in under 3 taps from home.

---

## 12. Testing Strategy (TDD)

Test-first for every feature.

- **Stores:** add/edit/delete/reorder links, pin link, status change, analytics increment, hydration.
- **Services:** deep-link parse/build, share payload generation, storage hydration round-trip, URL + username validation.
- **Components:** LinkRow tap increments click counter; TabBar FAB navigates; EmptyState renders CTA; theme tokens applied.

Jest + React Native Testing Library.

---

## 13. Build Sequencing (internal phases)

1. **Foundation** — theme/tokens, platform registry, storage service, Zustand stores (test-first).
2. **Onboarding** — welcome + setup, username validation, avatar.
3. **My Wallet** — profile card, link CRUD, drag-reorder, status toggle, empty states.
4. **Profile Editor** — inline edit, theme/accent/shape pickers, live preview.
5. **Public Profile** — premium card render, deep-link routing, "not found" screen.
6. **Share Flow** — QR, copy, native share, image export, NFC placeholder.
7. **Analytics** — counters + stats screen.
8. **Discovery** — seeded feed, search, follow/save.

---

## 14. UX Principles

- Snappy interactions (Reanimated everywhere).
- Beautiful, actionable empty states.
- Sharing reachable in under 3 taps from home.
- Public profile loads and feels premium offline (cached/local).
- No account or backend required in V1.

---

## 15. Out of Scope (V1)

- Backend / cloud sync / cross-device profile loading.
- Real (non-mocked) discovery of other users.
- NFC bump (placeholder only).
- Premium/paywall ("Upgrade" is a visual element, no billing).
