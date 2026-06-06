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
