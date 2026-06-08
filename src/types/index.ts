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

export type WalletType = 'business' | 'personal' | 'creative' | 'custom'
export type WalletCardTheme = 'solid' | 'gradient' | 'minimal' | 'premium'

// A link owned by a specific wallet (separate from the global linksStore that
// powers the legacy /link screens + public profile).
export type WalletLink = {
  id: string
  walletId: string
  category: LinkCategory
  platform: string
  label: string
  url: string
  icon: string
  iconColor: string
  active: boolean
  clicks: number
  order: number
}

export type Connection = {
  id: string
  walletId: string
  name: string
  avatar: string
  location: string
  connectedAt: string
}

// A swipeable wallet on the Home screen, with its own links + connections.
// The primary wallet is seeded from the user's Profile.
export type Wallet = {
  id: string
  type: WalletType
  label: string // e.g. "Business"
  sublabel: string // e.g. "profile"
  name: string
  bio: string
  avatar: string
  directMode: boolean
  // appearance (personalization)
  cardTheme: WalletCardTheme
  color: string
  gradient: [string, string] | null
  icon: string // Ionicon name
  iconColor: string
  links: WalletLink[]
  connections: Connection[]
  createdAt: string
  updatedAt: string
}
