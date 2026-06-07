import React from 'react'
import { useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { TextField } from '../../components/TextField'
import { ProfileCard } from '../../components/ProfileCard'
import { Card } from '../../components/Card'
import { useProfileStore } from '../../store/profileStore'
import { ThemeName, AvatarShape, ProfileStatus } from '../../types'
import * as S from './edit.styles'

const THEMES: { key: ThemeName; label: string }[] = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'glass', label: 'Glass' },
  { key: 'minimal', label: 'Minimal' },
]
const SHAPES: { key: AvatarShape; label: string }[] = [
  { key: 'circle', label: 'Circle' },
  { key: 'square', label: 'Square' },
  { key: 'rounded', label: 'Rounded' },
]
const STATUSES: { key: ProfileStatus; label: string }[] = [
  { key: 'open', label: 'Open to work' },
  { key: 'freelance', label: 'Freelance' },
  { key: 'unavailable', label: 'Not available' },
]
const ACCENTS = ['#C5F24A', '#FF6B6B', '#5C9DFF', '#FFB23E', '#B57BFF', '#34D399']

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <S.Chip $active={active} onPress={onPress}>
      <S.ChipText $active={active}>{label}</S.ChipText>
    </S.Chip>
  )
}

export default function EditProfile() {
  const theme = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const setStatus = useProfileStore((s) => s.setStatus)
  const setTheme = useProfileStore((s) => s.setTheme)
  const setAccentColor = useProfileStore((s) => s.setAccentColor)
  const setAvatarShape = useProfileStore((s) => s.setAvatarShape)

  if (!profile) return null

  const toggleTag = (tag: string) => {
    const has = profile.tags.includes(tag)
    updateProfile({ tags: has ? profile.tags.filter((x) => x !== tag) : [...profile.tags, tag] })
  }

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!perm.granted) return
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    })
    if (!result.canceled && result.assets && result.assets[0]) {
      updateProfile({ avatar: result.assets[0].uri })
    }
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.HeaderRow>
            <S.BackButton onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
            </S.BackButton>
            <S.HeaderTitle>Edit profile</S.HeaderTitle>
          </S.HeaderRow>

          {/* live preview */}
          <S.PreviewWrap>
            <ProfileCard profile={profile} />
          </S.PreviewWrap>

          <Card>
            <S.ChangeAvatar onPress={pickAvatar}>
              <S.ChangeAvatarText>Change avatar</S.ChangeAvatarText>
            </S.ChangeAvatar>
            <TextField label="Name" value={profile.name} onChangeText={(v) => updateProfile({ name: v })} />
            <TextField label="Bio" value={profile.bio} multiline onChangeText={(v) => updateProfile({ bio: v })} />

            <S.SectionTitle>Status</S.SectionTitle>
            <S.Row>
              {STATUSES.map((s) => (
                <Chip key={s.key} label={s.label} active={profile.status === s.key} onPress={() => setStatus(s.key)} />
              ))}
            </S.Row>

            <S.SectionTitle>Skills</S.SectionTitle>
            <S.Row>
              {['design', 'dev', 'marketing', 'product', 'photography', 'writing'].map((tag) => (
                <Chip key={tag} label={tag} active={profile.tags.includes(tag)} onPress={() => toggleTag(tag)} />
              ))}
            </S.Row>

            <S.SectionTitle>Theme</S.SectionTitle>
            <S.Row>
              {THEMES.map((th) => (
                <Chip key={th.key} label={th.label} active={profile.theme === th.key} onPress={() => setTheme(th.key)} />
              ))}
            </S.Row>

            <S.SectionTitle>Accent color</S.SectionTitle>
            <S.AccentRow>
              {ACCENTS.map((c) => (
                <S.Swatch
                  key={c}
                  testID={`accent-${c}`}
                  $color={c}
                  $selected={profile.accentColor === c}
                  onPress={() => setAccentColor(c)}
                />
              ))}
            </S.AccentRow>

            <S.SectionTitle>Avatar shape</S.SectionTitle>
            <S.Row>
              {SHAPES.map((sh) => (
                <Chip
                  key={sh.key}
                  label={sh.label}
                  active={profile.avatarShape === sh.key}
                  onPress={() => setAvatarShape(sh.key)}
                />
              ))}
            </S.Row>
          </Card>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
