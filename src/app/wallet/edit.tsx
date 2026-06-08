import React, { useState } from 'react'
import { Switch, useWindowDimensions } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { TextField } from '../../components/TextField'
import { WalletCard } from '../../components/WalletCard/WalletCard'
import { useWalletsStore } from '../../store/walletsStore'
import { WalletType, WalletCardTheme, Wallet } from '../../types'
import * as S from './edit.styles'

const TYPES: { key: WalletType; label: string }[] = [
  { key: 'business', label: 'Business' },
  { key: 'personal', label: 'Personal' },
  { key: 'creative', label: 'Creative' },
  { key: 'custom', label: 'Custom' },
]
const THEMES: { key: WalletCardTheme; label: string }[] = [
  { key: 'minimal', label: 'Minimal' },
  { key: 'solid', label: 'Solid' },
  { key: 'gradient', label: 'Gradient' },
  { key: 'premium', label: 'Premium' },
]
const COLORS = ['#1877F2', '#22C55E', '#8B5CF6', '#F97316', '#EF4444', '#EC4899', '#14B8A6', '#EAB308', '#6B7280']
const GRADIENTS: [string, string][] = [
  ['#8B5CF6', '#EC4899'],
  ['#3B82F6', '#06B6D4'],
  ['#22C55E', '#10B981'],
  ['#F97316', '#EF4444'],
]
const ICONS = ['briefcase-outline', 'person-outline', 'color-palette-outline', 'star-outline', 'rocket-outline', 'heart-outline', 'camera-outline', 'code-slash-outline']
const HEX_RE = /^#([0-9a-fA-F]{6})$/

export default function EditWallet() {
  const theme = useTheme()
  const router = useRouter()
  const { width } = useWindowDimensions()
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
  const [cardTheme, setCardTheme] = useState<WalletCardTheme>(wallet?.cardTheme ?? 'minimal')
  const [color, setColor] = useState(wallet?.color ?? '#4ADE80')
  const [hex, setHex] = useState(wallet?.color ?? '#4ADE80')
  const [gradient, setGradient] = useState<[string, string] | null>(wallet?.gradient ?? null)
  const [icon, setIcon] = useState(wallet?.icon ?? 'briefcase-outline')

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

  const preview: Wallet = { ...wallet, name, label, sublabel, bio, type, directMode, avatar, cardTheme, color, gradient, icon }

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!perm.granted) return
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 })
    if (!result.canceled && result.assets && result.assets[0]) setAvatar(result.assets[0].uri)
  }

  const onSave = () => {
    if (!name.trim()) return
    updateWallet(wallet.id, {
      name: name.trim(), label: label.trim() || 'Personal', sublabel: sublabel.trim() || 'profile',
      bio: bio.trim(), type, directMode, avatar, cardTheme, color, gradient, icon,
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

          {/* live preview */}
          <S.PreviewWrap>
            <WalletCard wallet={preview} width={width - 32} onToggleDirect={setDirectMode} />
          </S.PreviewWrap>

          <S.AvatarWrap onPress={pickAvatar} accessibilityRole="button" accessibilityLabel="Change avatar">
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

          <S.SectionLabel>Card style</S.SectionLabel>
          <S.ChipRow>
            {THEMES.map((t) => (
              <S.Chip key={t.key} $active={cardTheme === t.key} onPress={() => setCardTheme(t.key)}>
                <S.ChipText $active={cardTheme === t.key}>{t.label}</S.ChipText>
              </S.Chip>
            ))}
          </S.ChipRow>

          <S.SectionLabel>Color</S.SectionLabel>
          <S.SwatchRow>
            {COLORS.map((c) => (
              <S.ColorSwatch
                key={c}
                testID={`color-${c}`}
                $color={c}
                $selected={color === c}
                onPress={() => {
                  setColor(c)
                  setHex(c)
                }}
              />
            ))}
          </S.SwatchRow>
          <TextField
            label="Custom color (hex)"
            value={hex}
            autoCapitalize="none"
            onChangeText={(v) => {
              setHex(v)
              if (HEX_RE.test(v.trim())) setColor(v.trim())
            }}
          />

          <S.SectionLabel>Gradient</S.SectionLabel>
          <S.SwatchRow>
            <S.NoneSwatch testID="gradient-none" $selected={gradient === null} onPress={() => setGradient(null)}>
              <Ionicons name="close" size={16} color={theme.colors.textSecondary} />
            </S.NoneSwatch>
            {GRADIENTS.map((g, i) => (
              <S.GradPress
                key={i}
                testID={`gradient-${i}`}
                $selected={gradient?.[0] === g[0] && gradient?.[1] === g[1]}
                onPress={() => {
                  setGradient(g)
                  if (cardTheme !== 'gradient' && cardTheme !== 'premium') setCardTheme('gradient')
                }}
              >
                <S.GradSwatch colors={g} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
              </S.GradPress>
            ))}
          </S.SwatchRow>

          <S.SectionLabel>Icon</S.SectionLabel>
          <S.SwatchRow>
            {ICONS.map((ic) => (
              <S.IconSwatch key={ic} testID={`icon-${ic}`} $selected={icon === ic} onPress={() => setIcon(ic)}>
                <Ionicons name={ic as React.ComponentProps<typeof Ionicons>['name']} size={18} color={theme.colors.text} />
              </S.IconSwatch>
            ))}
          </S.SwatchRow>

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
