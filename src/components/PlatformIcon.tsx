import React from 'react'
import { FontAwesome5, Ionicons, Feather } from '@expo/vector-icons'
import { getPlatform } from '../theme/platforms'
import * as S from './PlatformIcon.styles'

type IconDef = { lib: 'fa5' | 'ion' | 'feather'; name: string }

// Brand icons via FontAwesome5; non-brand platforms fall back to Ionicons/Feather.
const ICONS: Record<string, IconDef> = {
  facebook: { lib: 'fa5', name: 'facebook' },
  snapchat: { lib: 'fa5', name: 'snapchat' },
  instagram: { lib: 'fa5', name: 'instagram' },
  linkedin: { lib: 'fa5', name: 'linkedin-in' },
  twitter: { lib: 'fa5', name: 'twitter' },
  tiktok: { lib: 'fa5', name: 'tiktok' },
  youtube: { lib: 'fa5', name: 'youtube' },
  github: { lib: 'fa5', name: 'github' },
  behance: { lib: 'fa5', name: 'behance' },
  dribbble: { lib: 'fa5', name: 'dribbble' },
  website: { lib: 'ion', name: 'globe-outline' },
  notion: { lib: 'feather', name: 'file-text' },
  figma: { lib: 'fa5', name: 'figma' },
  appstore: { lib: 'fa5', name: 'app-store-ios' },
  googleplay: { lib: 'fa5', name: 'google-play' },
  email: { lib: 'ion', name: 'mail' },
  whatsapp: { lib: 'fa5', name: 'whatsapp' },
  telegram: { lib: 'fa5', name: 'telegram-plane' },
  phone: { lib: 'ion', name: 'call' },
}

const FALLBACK: IconDef = { lib: 'feather', name: 'link' }

export function PlatformIcon({ platform, size = 40 }: { platform: string; size?: number }) {
  const def = getPlatform(platform)
  const icon = ICONS[platform] ?? FALLBACK
  const glyph = size * 0.5
  return (
    <S.Circle $size={size} $bg={def.color} accessibilityLabel={def.label}>
      {icon.lib === 'fa5' ? (
        <FontAwesome5 name={icon.name as React.ComponentProps<typeof FontAwesome5>['name']} size={glyph} color="#FFFFFF" />
      ) : icon.lib === 'ion' ? (
        <Ionicons name={icon.name as React.ComponentProps<typeof Ionicons>['name']} size={glyph} color="#FFFFFF" />
      ) : (
        <Feather name={icon.name as React.ComponentProps<typeof Feather>['name']} size={glyph} color="#FFFFFF" />
      )}
    </S.Circle>
  )
}
