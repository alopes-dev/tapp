import React, { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { WalletRow } from '../../components/WalletRow'
import { EmptyState } from '../../components/EmptyState'
import { useDiscoveryStore } from '../../store/discoveryStore'

export default function Discover() {
  const t = useTheme()
  const router = useRouter()
  const search = useDiscoveryStore((s) => s.search)
  const follows = useDiscoveryStore((s) => s.follows)
  const toggleFollow = useDiscoveryStore((s) => s.toggleFollow)
  const [query, setQuery] = useState('')

  const results = search(query)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 12 }}>
            Discover
          </Text>

          <Card style={{ marginBottom: 14 }}>
            <TextField
              label="Search"
              placeholder="Search by name or skill"
              autoCapitalize="none"
              value={query}
              onChangeText={setQuery}
            />
          </Card>

          {results.length === 0 ? (
            <Card>
              <EmptyState icon="🔎" title="No wallets found" subtitle={`Nothing matches "${query}"`} />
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
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
