import React, { useMemo, useState } from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PlatformIcon } from '../../components/PlatformIcon'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { platforms, getPlatform, buildPlatformUrl } from '../../theme/platforms'
import { useLinksStore } from '../../store/linksStore'
import { validateUrl } from '../../services/validation'
import { LinkCategory } from '../../types'
import * as S from './add.styles'

const POPULAR = ['instagram', 'twitter', 'linkedin', 'github']
const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact']
const CATEGORY_TITLE: Record<LinkCategory, string> = {
  social: 'Social',
  portfolio: 'Portfolio',
  contact: 'Contact',
  custom: 'Custom',
}

export default function AddLink() {
  const theme = useTheme()
  const router = useRouter()
  const addLink = useLinksStore((s) => s.addLink)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | undefined>(undefined)

  const byCategory = useMemo(() => {
    const q = query.trim().toLowerCase()
    const groups: Record<string, string[]> = {}
    for (const key of Object.keys(platforms)) {
      const def = platforms[key]
      if (q && !def.label.toLowerCase().includes(q) && !key.includes(q)) continue
      groups[def.category] = groups[def.category] ?? []
      groups[def.category].push(key)
    }
    return groups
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
    addLink({
      category: def.category,
      platform: selected,
      label: def.label,
      url,
      icon: selected,
      section: null,
    })
    router.back()
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.HeaderRow>
            <S.BackButton onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
            </S.BackButton>
            <S.HeaderTitle>Add new social link</S.HeaderTitle>
          </S.HeaderRow>

          <S.SectionCard>
            <TextField
              label="Search"
              placeholder="Search links"
              value={query}
              autoCapitalize="none"
              onChangeText={setQuery}
            />
          </S.SectionCard>

          {/* most popular */}
          <S.SectionCard>
            <S.SectionTitle>Most Popular</S.SectionTitle>
            <S.PopularRow>
              {POPULAR.map((key) => (
                <S.PopularItem key={key} onPress={() => setSelected(key)}>
                  <PlatformIcon platform={key} size={48} />
                  <S.PopularLabel>{getPlatform(key).label}</S.PopularLabel>
                </S.PopularItem>
              ))}
            </S.PopularRow>
          </S.SectionCard>

          {/* selected platform input */}
          {selected ? (
            <S.SectionCard>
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
            </S.SectionCard>
          ) : null}

          {/* category browse */}
          {CATEGORY_ORDER.map((cat) =>
            byCategory[cat] && byCategory[cat].length > 0 ? (
              <S.SectionCard key={cat}>
                <S.SectionTitle>{CATEGORY_TITLE[cat]}</S.SectionTitle>
                {byCategory[cat].map((key) => (
                  <S.BrowseRow key={key} onPress={() => setSelected(key)}>
                    <PlatformIcon platform={key} size={34} />
                    <S.BrowseLabel>{getPlatform(key).label}</S.BrowseLabel>
                  </S.BrowseRow>
                ))}
              </S.SectionCard>
            ) : null
          )}
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
