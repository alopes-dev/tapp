import React, { useState } from 'react'
import { RefreshControl } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { SearchBar } from '../components/SearchBar/SearchBar'
import { WalletRow } from '../components/WalletRow'
import { EmptyState } from '../components/EmptyState'
import { useDiscoveryStore } from '../store/discoveryStore'
import * as S from './following.styles'

export default function Following() {
  const theme = useTheme()
  const router = useRouter()
  const wallets = useDiscoveryStore((s) => s.wallets)()
  const follows = useDiscoveryStore((s) => s.follows)
  const toggleFollow = useDiscoveryStore((s) => s.toggleFollow)

  const [query, setQuery] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  const followed = wallets.filter((w) => follows.includes(w.profile.username))
  const q = query.trim().toLowerCase()
  const filtered = q
    ? followed.filter(
        (w) => w.profile.name.toLowerCase().includes(q) || w.profile.username.toLowerCase().includes(q)
      )
    : followed

  const onRefresh = () => {
    // No backend — refresh is instantaneous (local data).
    setRefreshing(true)
    setRefreshing(false)
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Header>
          <S.BackBtn onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back">
            <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
          </S.BackBtn>
          <S.Title>Following</S.Title>
          <S.Spacer />
        </S.Header>

        <S.Scroll refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          {followed.length === 0 ? (
            <EmptyState
              icon="people-outline"
              title="You're not following anyone yet"
              subtitle="Discover people on the Explore tab and tap Follow to see them here."
              ctaLabel="Explore people"
              onCtaPress={() => router.push('/discover' as any)}
            />
          ) : (
            <>
              <S.SearchWrap>
                <SearchBar value={query} onChangeText={setQuery} placeholder="Search people you follow" />
              </S.SearchWrap>
              {filtered.map((w) => (
                <WalletRow
                  key={w.profile.id}
                  profile={w.profile}
                  following
                  onPress={() => router.push(`/u/${w.profile.username}` as any)}
                  onToggleFollow={() => toggleFollow(w.profile.username)}
                  followTestID={`follow-${w.profile.username}`}
                />
              ))}
            </>
          )}
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
