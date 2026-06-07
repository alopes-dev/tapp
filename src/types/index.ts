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

export type WalletType = 'business' | 'personal' | 'creative'

// A swipeable wallet identity on the Home screen. The primary wallet is seeded
// from the user's Profile; additional wallets are standalone identities.
export type Wallet = {
  id: string
  type: WalletType
  label: string // e.g. "Business"
  sublabel: string // e.g. "profile"
  name: string
  bio: string
  avatar: string
  connectedCount: number
  directMode: boolean
  activeLinkCount: number
  linkPlatforms: string[] // platform keys for the icon row
}
