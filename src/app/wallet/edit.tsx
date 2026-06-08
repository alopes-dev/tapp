import React, { useState } from 'react'
import { Switch } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../../components/Avatar'
import { TextField } from '../../components/TextField'
import { useWalletsStore } from '../../store/walletsStore'
import { WalletType } from '../../types'
import * as S from './edit.styles'

const TYPES: { key: WalletType; label: string }[] = [
  { key: 'business', label: 'Business' },
  { key: 'personal', label: 'Personal' },
  { key: 'creative', label: 'Creative' },
  { key: 'custom', label: 'Custom' },
]

export default function EditWallet() {
  const theme = useTheme()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const wallet = useWalletsStore((s) => s.wallets.find((w) => w.id === id))
  const updateWallet = useWalletsStore((s) => s.updateWallet)

  const [name, setName] = useState(wallet?.name ?? '')
  const [label, setLabel] = useState(wallet?.label ?? '')
  const [sublabel, setSublabel] = useState(wallet?.sublabel ?? '')
  const [bio, setBio] = useState(wallet?.bio ?? '')
  const [type, setType] = useState<WalletType>(wallet?.type ?? 'personal')
  const [directMode, setDirectMode] = useState(wallet?.directMode ?? false)
  const [avatar, setAvatar] = useState(wallet?.avatar ?? '')

  if (!wallet) {
    return (
      <S.Screen>
        <S.Safe>
          <S.NotFound>
            <S.NotFoundText>Wallet not found</S.NotFoundText>
          </S.NotFound>
        </S.Safe>
      </S.Screen>
    )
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
      setAvatar(result.assets[0].uri)
    }
  }

  const onSave = () => {
    if (!name.trim()) return
    updateWallet(wallet.id, {
      name: name.trim(),
      label: label.trim() || 'Personal',
      sublabel: sublabel.trim() || 'profile',
      bio: bio.trim(),
      type,
      directMode,
      avatar,
    })
    router.back()
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.HeaderRow>
            <S.BackBtn onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back">
              <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
            </S.BackBtn>
            <S.HeaderTitle>Edit wallet</S.HeaderTitle>
            <S.HeaderSpacer />
          </S.HeaderRow>

          <S.AvatarWrap onPress={pickAvatar} accessibilityRole="button" accessibilityLabel="Change avatar">
            <Avatar uri={avatar || undefined} name={name} size={72} shape="circle" />
            <S.ChangeAvatarText>Change avatar</S.ChangeAvatarText>
          </S.AvatarWrap>

          <TextField label="Name" value={name} onChangeText={setName} />
          <TextField label="Label" value={label} onChangeText={setLabel} />
          <TextField label="Sublabel" value={sublabel} onChangeText={setSublabel} />
          <TextField label="Bio" value={bio} multiline onChangeText={setBio} />

          <S.SectionLabel>Type</S.SectionLabel>
          <S.ChipRow>
            {TYPES.map((t) => (
              <S.Chip key={t.key} $active={type === t.key} onPress={() => setType(t.key)}>
                <S.ChipText $active={type === t.key}>{t.label}</S.ChipText>
              </S.Chip>
            ))}
          </S.ChipRow>

          <S.DirectRow>
            <S.DirectLabel>Direct mode</S.DirectLabel>
            <Switch
              value={directMode}
              onValueChange={setDirectMode}
              trackColor={{ true: theme.colors.accent, false: 'rgba(0,0,0,0.12)' }}
              thumbColor="#FFFFFF"
              accessibilityLabel="Toggle direct mode"
            />
          </S.DirectRow>

          <S.SaveBtn onPress={onSave} accessibilityRole="button">
            <S.SaveText>Save changes</S.SaveText>
          </S.SaveBtn>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
