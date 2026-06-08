import React, { useMemo, useState } from 'react'
import { FlatList } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { PlatformItem, PopularPlatform } from '../../components/PlatformItem/PlatformItem'
import { PromoBanner } from '../../components/PromoBanner/PromoBanner'
import { PlatformIcon } from '../../components/PlatformIcon'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { getPlatform, buildPlatformUrl } from '../../theme/platforms'
import { useLinksStore } from '../../store/linksStore'
import { useWalletsStore } from '../../store/walletsStore'
import { validateUrl } from '../../services/validation'
import * as S from './add.styles'

const mostPopular: PopularPlatform[] = [
  { id: 'facebook', label: 'Facebook', icon: 'facebook', color: '#1877F2' },
  { id: 'twitter', label: 'Twitter', icon: 'twitter', color: '#1DA1F2' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', color: '#0A66C2' },
  { id: 'snapchat', label: 'SnapChat', icon: 'snapchat', color: '#FFFC00', iconColor: '#0A0A0A' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', color: '#E1306C' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', color: '#FF0000' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', color: '#0A0A0A' },
  { id: 'github', label: 'GitHub', icon: 'github', color: '#333333' },
  { id: 'behance', label: 'Behance', icon: 'behance', color: '#1769FF' },
  { id: 'dribbble', label: 'Dribbble', icon: 'dribbble', color: '#EA4C89' },
]

export default function AddLink() {
  const theme = useTheme()
  const router = useRouter()
  const { walletId } = useLocalSearchParams<{ walletId?: string }>()
  const addLink = useLinksStore((s) => s.addLink)
  const addWalletLink = useWalletsStore((s) => s.addLink)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | undefined>(undefined)

  // Filter the Most Popular list by label (case-insensitive). Existing behaviour.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return mostPopular
    return mostPopular.filter((p) => p.label.toLowerCase().includes(q))
  }, [query])

  const onAdd = () => {
    if (!selected) return
    const v = value.trim()
    if (!v) {
      setError('Enter your handle or URL')
      return
    }
    const url = buildPlatformUrl(selected, v)
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    const def = getPlatform(selected)
    if (walletId) {
      // Adding to a specific wallet (from the Wallet Detail screen).
      addWalletLink(walletId, {
        category: def.category, platform: selected, label: def.label, url,
        icon: selected, iconColor: '#FFFFFF', active: true, clicks: 0, order: 0,
      })
    } else {
      // Legacy global link (FAB / Home + button).
      addLink({ category: def.category, platform: selected, label: def.label, url, icon: selected, section: null })
    }
    router.back()
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Header>
            <S.BackBtn onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back">
              <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
            </S.BackBtn>
            <S.HeaderTitle>Add new social link</S.HeaderTitle>
            <S.HeaderSpacer />
          </S.Header>

          <S.TopCard>
            <S.CardTitle>Add social link</S.CardTitle>
            <S.CardSubtitle>Add new social link from the social platform</S.CardSubtitle>
            <SearchBar value={query} onChangeText={setQuery} />
          </S.TopCard>

          <S.SectionLabel>Most Popular</S.SectionLabel>
          <S.ListWrap>
            <FlatList
              data={filtered}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(p) => p.id}
              contentContainerStyle={S.ListContent}
              renderItem={({ item }) => <PlatformItem platform={item} onPress={setSelected} />}
            />
          </S.ListWrap>

          {selected ? (
            <S.SelectedCard>
              <S.SelectedHeader>
                <PlatformIcon platform={selected} size={40} />
                <S.SelectedName>{getPlatform(selected).label}</S.SelectedName>
              </S.SelectedHeader>
              <TextField
                label="Handle or URL"
                placeholder="your handle or URL"
                autoCapitalize="none"
                value={value}
                onChangeText={(v) => {
                  setValue(v)
                  if (error) setError(undefined)
                }}
                error={error}
              />
              <PillButton label="Add link" onPress={onAdd} />
            </S.SelectedCard>
          ) : null}

          <S.PromoWrap>
            <PromoBanner
              headline={'All the professional\nin one place'}
              image={{ uri: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=80' }}
              onPlay={() => {}}
            />
          </S.PromoWrap>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
