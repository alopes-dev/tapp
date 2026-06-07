# Refactor — styled-components/native + @expo/vector-icons (conventions & reference)

Goal: replace inline styles with `styled-components/native` (styles in dedicated `*.styles.ts` files) and replace every emoji/UI icon with `@expo/vector-icons`. **Behaviour, layout, navigation, logic, props, and tests must stay identical** (pixel-identical). Light + lime + the runtime theme picker are preserved via a theme bridge.

## Foundation (already built — DO NOT recreate)
- `src/theme/index.ts` — `buildTheme(tokens)` → AppTheme `{ colors{background,surface,surfaceElevated,border,text,textSecondary,textMuted,accent,onAccent,buttonBg,buttonText,danger,success}, spacing{xs..xxl}, radius{sm..full}, typography, cardRadius }`; `themeFor(name,accent)`.
- `src/theme/styled.d.ts` — augments styled-components `DefaultTheme` = AppTheme (so `theme` is typed in templates).
- `src/app/_layout.tsx` — mounts styled `ThemeProvider` (dynamic, from profile) AROUND the Stack, inside our legacy `ThemeProvider`. Both run during the transition.
- `src/test/render.tsx` — `render` wrapped in styled `ThemeProvider` (light theme) + re-exports the rest of RNTL.
- `@types/styled-components-react-native` was REMOVED (v6 ships its own types; the v5 package breaks tsc).

## Styled-components rules
- One `Component.styles.ts` per component/screen. **No styled component inside a `.tsx`.** Import as `import * as S from './Component.styles'`.
- Use `styled(Pressable)` / `styled(Text)` / `styled(View)` / `styled(ScrollView)` / `styled(TextInput)` / `styled(Image)` (import the RN component). `styled.View`/`styled.Text` shortcuts also work for plain ones.
- **Transient props** for anything that drives style: prefix with `$` (e.g. `$variant`, `$active`, `$size`, `$bg`) so they are not forwarded to the native node. Type them: `styled(Pressable)<{ $active: boolean }>\`...\``.
- Read theme in templates: `${({ theme }) => theme.colors.text}`. Use literal px and the EXACT font sizes/families/colors the current inline style used (pixel-identical first; tokens where they map cleanly).
- css-to-react-native gotchas (verified): use kebab-case; `padding: 16px 24px;` = vertical 16 / horizontal 24; shadows = `shadow-color`, `shadow-opacity`, `shadow-radius: 12px`, `shadow-offset: 0px 6px;`, `elevation: 2;`; `border-top-width: 1px;` + `border-top-color`; `font-weight: 700;`.
- Keep the public `style?` prop passthrough where a component already exposed one (callers use it for layout) — pass it straight to the outer styled component (`<S.Outer style={style} .../>`). That is an allowed API, not an inline style of this component.
- Dynamic/conditional → transient props (see PillButton.styles.ts). Do NOT convert Reanimated/Animated styles (none exist in this app).

## Icon rules (@expo/vector-icons), always explicit `size` + `color`
- **UI / nav** → `Ionicons`: back `chevron-back`, add `add`, eye `eye-outline`, send `paper-plane-outline`, qr `qr-code`, copy `copy-outline`, share `share-social-outline`, search `search`, pin `pin`/`pin-outline`, reorder `reorder-three`, card/hero `card`, mail `mail`, call `call`, globe `globe-outline`, not-found `search`, analytics-empty `bar-chart-outline`, link `link`, diamond/upgrade `diamond-outline`, nfc `radio-outline`.
- **Subtle/secondary** → `Feather`: edit `edit-2`, external-link `external-link`, chevrons `chevron-right`, file `file-text`, link `link`.
- **Social/brand** → `FontAwesome5` (brand glyphs): instagram, linkedin-in, twitter, tiktok, youtube, github, behance, dribbble, whatsapp, telegram-plane, figma, app-store-ios, google-play. Non-brand fallbacks: email→Ionicons `mail`, phone→Ionicons `call`, website→Ionicons `globe-outline`, notion→Feather `file-text`, custom→Feather `link`.
- Colors come from theme tokens (e.g. `theme.colors.textSecondary`) or, for social chips, white on the brand-color circle. Never hardcode a hex that should be a token.
- Replace every emoji used as an icon. Emoji inside a normal word/label that is NOT an icon: leave it (none here except `💎 Upgrade`/`📡 NFC` which ARE icons → convert to an Ionicons next to the text).

## Test rule
Any test that **renders** a converted component/screen must import from the helper instead of RNTL:
`import { render, fireEvent, waitFor } from '<relative>/test/render'`
Relative paths: `src/components/X.test.tsx` → `'../test/render'`; `src/app/(tabs)/X.test.tsx` → `'../../test/render'`; `src/app/link/X.test.tsx` → `'../../test/render'`; `src/app/onboarding|profile|share|u/X.test.tsx` → `'../../test/render'`. Store/service tests (no render) are unchanged. Do NOT change test assertions except where they asserted a now-removed emoji glyph (see PlatformIcon).

## Reference conversions (already done — copy these patterns)
- `PillButton.tsx` / `PillButton.styles.ts` — transient props, style passthrough, theme colors.
- `PlatformIcon.tsx` / `PlatformIcon.styles.ts` — multi-lib icon mapping inside a styled circle.
- `EmptyState.tsx` / `EmptyState.styles.ts` — Ionicons from the `icon` prop (now an Ionicons name) + text.
- `Card.tsx` / `Card.styles.ts` — styled View with shadow + `style` passthrough.

## Validation per file pair
`npx tsc --noEmit` clean · the file's test passes (`npx jest <path>`) · no `style={{` left in the `.tsx` (except `style={style}`/`style={someStyleProp}` passthrough) · no styled component in the `.tsx` · icons have size+color.
