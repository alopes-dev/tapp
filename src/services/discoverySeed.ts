import { SampleWallet } from '../types'

export const discoverySeed: SampleWallet[] = [
  {
    profile: {
      id: 's1', name: 'Bessie Cooper', username: 'bessie', bio: 'Product designer in LA',
      avatar: '', tags: ['design', 'product'], status: 'open', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's1l1', category: 'social', platform: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com/bessie', icon: 'dribbble', active: true, clicks: 0, order: 0, section: null },
    ],
  },
  {
    profile: {
      id: 's2', name: 'Julie Marsh', username: 'julie', bio: 'Frontend dev & freelancer',
      avatar: '', tags: ['dev', 'react'], status: 'freelance', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's2l1', category: 'social', platform: 'github', label: 'GitHub', url: 'https://github.com/julie', icon: 'github', active: true, clicks: 0, order: 0, section: null },
    ],
  },
  {
    profile: {
      id: 's3', name: 'Regina Vu', username: 'regina', bio: 'Marketing lead',
      avatar: '', tags: ['marketing', 'growth'], status: 'unavailable', theme: 'light',
      accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    links: [
      { id: 's3l1', category: 'social', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/regina', icon: 'linkedin', active: true, clicks: 0, order: 0, section: null },
    ],
  },
]
