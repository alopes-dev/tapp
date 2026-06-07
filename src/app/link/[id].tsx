import React, { useState } from 'react'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { useProfileStore } from '../../store/profileStore'
import { validateUrl } from '../../services/validation'
import * as S from './[id].styles'

export default function EditLink() {
  const theme = useTheme()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const link = useLinksStore((s) => s.links.find((l) => l.id === id))
  const updateLink = useLinksStore((s) => s.updateLink)
  const deleteLink = useLinksStore((s) => s.deleteLink)
  const profile = useProfileStore((s) => s.profile)
  const setPinnedLink = useProfileStore((s) => s.setPinnedLink)

  const [label, setLabel] = useState(link?.label ?? '')
  const [url, setUrl] = useState(link?.url ?? '')
  const [error, setError] = useState<string | undefined>(undefined)

  if (!link) {
    return (
      <S.NotFound>
        <S.NotFoundText>Link not found</S.NotFoundText>
      </S.NotFound>
    )
  }

  const isPinned = profile?.pinnedLinkId === link.id

  const onSave = () => {
    if (!label.trim()) return
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    updateLink(link.id, { label: label.trim(), url: url.trim() })
    router.back()
  }

  const onDelete = () => {
    if (profile?.pinnedLinkId === link.id) setPinnedLink(null)
    deleteLink(link.id)
    router.back()
  }

  const onTogglePin = () => {
    if (!profile) return
    setPinnedLink(isPinned ? null : link.id)
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.HeaderRow>
            <S.BackButton onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
            </S.BackButton>
            <S.HeaderTitle>Edit link</S.HeaderTitle>
          </S.HeaderRow>

          <S.FormCard>
            <S.LinkHeader>
              <PlatformIcon platform={link.platform} size={40} />
              <S.LinkName>{link.label}</S.LinkName>
            </S.LinkHeader>
            <TextField label="Label" value={label} onChangeText={setLabel} />
            <TextField
              label="URL"
              value={url}
              autoCapitalize="none"
              onChangeText={(v) => {
                setUrl(v)
                if (error) setError(undefined)
              }}
              error={error}
            />
            <PillButton label="Save" onPress={onSave} disabled={!label.trim()} />
          </S.FormCard>

          <S.PinCard>
            <S.PinRow onPress={onTogglePin}>
              <S.PinLabel>{isPinned ? 'Unpin from top' : 'Pin to top'}</S.PinLabel>
              <Ionicons name={isPinned ? 'pin' : 'pin-outline'} size={18} color={theme.colors.text} />
            </S.PinRow>
          </S.PinCard>

          <S.DeleteButton onPress={onDelete} accessibilityRole="button">
            <S.DeleteText>Delete link</S.DeleteText>
          </S.DeleteButton>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
