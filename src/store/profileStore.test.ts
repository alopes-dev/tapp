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
