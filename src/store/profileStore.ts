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
