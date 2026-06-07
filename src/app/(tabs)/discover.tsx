import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { TextField } from '../../components/TextField'
import { WalletRow } from '../../components/WalletRow'
import { EmptyState } from '../../components/EmptyState'
import { useDiscoveryStore } from '../../store/discoveryStore'
import { Card } from '../../components/Card'
import * as S from './discover.styles'

export default function Discover() {
  const router = useRouter()
  const search = useDiscoveryStore((s) => s.search)
  const follows = useDiscoveryStore((s) => s.follows)
  const toggleFollow = useDiscoveryStore((s) => s.toggleFollow)
  const [query, setQuery] = useState('')

  const results = search(query)

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Title>Discover</S.Title>

          <S.SearchCard>
            <TextField
              label="Search"
              placeholder="Search by name or skill"
              autoCapitalize="none"
              value={query}
              onChangeText={setQuery}
            />
          </S.SearchCard>

          {results.length === 0 ? (
            <Card>
              <EmptyState icon="search" title="No wallets found" subtitle={`Nothing matches "${query}"`} />
            </Card>
          ) : (
            results.map((w) => (
              <WalletRow
                key={w.profile.id}
                profile={w.profile}
                following={follows.includes(w.profile.username)}
                onPress={() => router.push(`/u/${w.profile.username}` as any)}
                onToggleFollow={() => toggleFollow(w.profile.username)}
                followTestID={`follow-${w.profile.username}`}
              />
            ))
          )}
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
