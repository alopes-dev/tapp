import React, { useEffect } from 'react'
import { View, Text, ScrollView, Pressable, Linking } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { ProfileCard } from '../../components/ProfileCard'
import { LinkRow } from '../../components/LinkRow'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { discoverySeed } from '../../services/discoverySeed'
import { Link } from '../../types'

export default function PublicProfile() {
  const t = useTheme()
  const router = useRouter()
  const { username } = useLocalSearchParams<{ username: string }>()
  const localProfile = useProfileStore((s) => s.profile)
  const localLinks = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)
  const recordView = useAnalyticsStore((s) => s.recordView)
  const recordLinkClick = useAnalyticsStore((s) => s.recordLinkClick)

  const isOwn = !!localProfile && localProfile.username === username
  const seed = !isOwn ? discoverySeed.find((w) => w.profile.username === username) : undefined
  const profile = isOwn ? localProfile : seed?.profile
  const links: Link[] = isOwn
    ? localLinks.filter((l) => l.active).sort((a, b) => a.order - b.order)
    : (seed?.links ?? [])

  useEffect(() => {
    if (isOwn) recordView(new Date().toISOString())
  }, [isOwn, recordView])

  if (!profile) {
    return (
      <View style={{ flex: 1, backgroundColor: t.background }}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState icon="🔍" title="Wallet not found" subtitle={`No wallet for @${username}`} />
        </SafeAreaView>
      </View>
    )
  }

  const onLinkPress = (link: Link) => {
    if (isOwn) {
      incrementClicks(link.id)
      recordLinkClick(link.id)
    }
    Linking.openURL(link.url).catch(() => {})
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ marginBottom: 14 }}>
            <ProfileCard profile={profile} />
          </View>

          {links.length > 0 ? (
            <View style={{ marginBottom: 20 }}>
              {links.map((link) => (
                <View
                  key={link.id}
                  style={{
                    backgroundColor: t.surface,
                    borderRadius: 16,
                    paddingHorizontal: 12,
                    marginBottom: 8,
                  }}
                >
                  <LinkRow link={link} onPress={() => onLinkPress(link)} />
                </View>
              ))}
            </View>
          ) : null}

          <PillButton label="Create my own Wallet" variant="accent" onPress={() => router.replace('/')} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
