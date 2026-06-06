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
