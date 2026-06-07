import { create } from 'zustand'
import { Wallet, WalletType } from '../types'

let counter = 0
function walletId(): string {
  counter += 1
  return `wal_${Date.now().toString(36)}_${counter}`
}

type NewWallet = {
  name: string
  type?: WalletType
  label?: string
  sublabel?: string
  bio?: string
  avatar?: string
  connectedCount?: number
  directMode?: boolean
  activeLinkCount?: number
  linkPlatforms?: string[]
}

type WalletsState = {
  wallets: Wallet[]
  activeId: string | null
  addWallet: (input: NewWallet) => string
  setActive: (id: string) => void
  setDirectMode: (id: string, value: boolean) => void
  /** Replace the whole list (used by hydration). */
  setWallets: (wallets: Wallet[], activeId?: string | null) => void
  /** Seed a single primary wallet if none exist yet. */
  ensureSeeded: (seed: Omit<Wallet, 'id'>) => void
  /** Update the fields of the primary (first) wallet in place. */
  syncPrimary: (patch: Partial<Omit<Wallet, 'id'>>) => void
}

export const useWalletsStore = create<WalletsState>((set, get) => ({
  wallets: [],
  activeId: null,
  addWallet: (input) => {
    const id = walletId()
    const wallet: Wallet = {
      id,
      type: input.type ?? 'personal',
      label: input.label ?? 'Personal',
      sublabel: input.sublabel ?? 'profile',
      name: input.name,
      bio: input.bio ?? '',
      avatar: input.avatar ?? '',
      connectedCount: input.connectedCount ?? 0,
      directMode: input.directMode ?? false,
      activeLinkCount: input.activeLinkCount ?? 0,
      linkPlatforms: input.linkPlatforms ?? [],
    }
    set((s) => ({ wallets: [...s.wallets, wallet], activeId: s.activeId ?? id }))
    return id
  },
  setActive: (id) => set({ activeId: id }),
  setDirectMode: (id, value) =>
    set((s) => ({ wallets: s.wallets.map((w) => (w.id === id ? { ...w, directMode: value } : w)) })),
  setWallets: (wallets, activeId) =>
    set((s) => ({ wallets, activeId: activeId ?? s.activeId ?? wallets[0]?.id ?? null })),
  ensureSeeded: (seed) => {
    if (get().wallets.length > 0) return
    const id = walletId()
    set({ wallets: [{ ...seed, id }], activeId: id })
  },
  syncPrimary: (patch) =>
    set((s) => {
      if (s.wallets.length === 0) return s
      const [first, ...rest] = s.wallets
      return { wallets: [{ ...first, ...patch }, ...rest] }
    }),
}))
