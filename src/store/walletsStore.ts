import { create } from 'zustand'
import { Wallet, WalletLink, Connection, WalletType } from '../types'

let counter = 0
function genId(prefix: string): string {
  counter += 1
  return `${prefix}_${Date.now().toString(36)}_${counter}`
}
function nowIso(): string {
  return new Date().toISOString()
}

type NewWallet = {
  name: string
  type?: WalletType
  label?: string
  sublabel?: string
  bio?: string
  avatar?: string
  directMode?: boolean
}
type SeedWallet = Omit<Wallet, 'id' | 'createdAt' | 'updatedAt'>
type NewLink = Omit<WalletLink, 'id' | 'walletId'>
type NewConnection = Omit<Connection, 'id' | 'walletId'>

type WalletsState = {
  wallets: Wallet[]
  activeId: string | null

  // wallet CRUD
  addWallet: (input: NewWallet) => string
  updateWallet: (id: string, data: Partial<Omit<Wallet, 'id'>>) => void
  deleteWallet: (id: string) => void
  setActive: (id: string) => void
  setDirectMode: (id: string, value: boolean) => void

  // hydration / seeding
  setWallets: (wallets: Wallet[], activeId?: string | null) => void
  ensureSeeded: (seed: SeedWallet) => void
  syncPrimaryIdentity: (patch: { name: string; bio: string; avatar: string }) => void

  // per-wallet links
  addLink: (walletId: string, link: NewLink) => void
  updateLink: (walletId: string, linkId: string, data: Partial<WalletLink>) => void
  deleteLink: (walletId: string, linkId: string) => void
  reorderLinks: (walletId: string, links: WalletLink[]) => void

  // per-wallet connections
  addConnection: (walletId: string, connection: NewConnection) => void
  removeConnection: (walletId: string, connectionId: string) => void
}

function mapWallet(s: WalletsState, id: string, fn: (w: Wallet) => Wallet): Wallet[] {
  return s.wallets.map((w) => (w.id === id ? fn(w) : w))
}

export const useWalletsStore = create<WalletsState>((set, get) => ({
  wallets: [],
  activeId: null,

  addWallet: (input) => {
    const id = genId('wal')
    const wallet: Wallet = {
      id,
      type: input.type ?? 'personal',
      label: input.label ?? 'Personal',
      sublabel: input.sublabel ?? 'profile',
      name: input.name,
      bio: input.bio ?? '',
      avatar: input.avatar ?? '',
      directMode: input.directMode ?? false,
      cardTheme: 'minimal',
      color: '#4ADE80',
      gradient: null,
      icon: 'briefcase-outline',
      iconColor: '#FFFFFF',
      links: [],
      connections: [],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    }
    set((s) => ({ wallets: [...s.wallets, wallet], activeId: s.activeId ?? id }))
    return id
  },

  updateWallet: (id, data) =>
    set((s) => ({ wallets: mapWallet(s, id, (w) => ({ ...w, ...data, updatedAt: nowIso() })) })),

  deleteWallet: (id) =>
    set((s) => ({
      wallets: s.wallets.filter((w) => w.id !== id),
      activeId: s.activeId === id ? (s.wallets.find((w) => w.id !== id)?.id ?? null) : s.activeId,
    })),

  setActive: (id) => set({ activeId: id }),

  setDirectMode: (id, value) =>
    set((s) => ({ wallets: mapWallet(s, id, (w) => ({ ...w, directMode: value, updatedAt: nowIso() })) })),

  setWallets: (wallets, activeId) =>
    set((s) => ({ wallets, activeId: activeId ?? s.activeId ?? wallets[0]?.id ?? null })),

  ensureSeeded: (seed) => {
    if (get().wallets.length > 0) return
    const id = genId('wal')
    const links = seed.links.map((l) => ({ ...l, walletId: id }))
    const connections = seed.connections.map((c) => ({ ...c, walletId: id }))
    set({ wallets: [{ ...seed, id, links, connections, createdAt: nowIso(), updatedAt: nowIso() }], activeId: id })
  },

  syncPrimaryIdentity: (patch) =>
    set((s) => {
      if (s.wallets.length === 0) return s
      const [first, ...rest] = s.wallets
      return { wallets: [{ ...first, ...patch, updatedAt: nowIso() }, ...rest] }
    }),

  addLink: (walletId, link) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        links: [...w.links, { ...link, id: genId('wln'), walletId, order: w.links.length }],
        updatedAt: nowIso(),
      })),
    })),

  updateLink: (walletId, linkId, data) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        links: w.links.map((l) => (l.id === linkId ? { ...l, ...data } : l)),
        updatedAt: nowIso(),
      })),
    })),

  deleteLink: (walletId, linkId) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        links: w.links.filter((l) => l.id !== linkId),
        updatedAt: nowIso(),
      })),
    })),

  reorderLinks: (walletId, links) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        links: links.map((l, i) => ({ ...l, order: i })),
        updatedAt: nowIso(),
      })),
    })),

  addConnection: (walletId, connection) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        connections: [{ ...connection, id: genId('con'), walletId }, ...w.connections],
        updatedAt: nowIso(),
      })),
    })),

  removeConnection: (walletId, connectionId) =>
    set((s) => ({
      wallets: mapWallet(s, walletId, (w) => ({
        ...w,
        connections: w.connections.filter((c) => c.id !== connectionId),
        updatedAt: nowIso(),
      })),
    })),
}))
