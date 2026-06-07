import React from 'react'
import { View, Text, ScrollView, Pressable, Linking } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { Avatar } from '../../components/Avatar'
import { StatusBadge } from '../../components/StatusBadge'
import { TagChip } from '../../components/TagChip'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { LinkRow } from '../../components/LinkRow'
import { SectionHeader } from '../../components/SectionHeader'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { LinkCategory, Link } from '../../types'

export default function Home() {
  const t = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const links = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)

  if (!profile) return null

  const activeLinks = links.filter((l) => l.active).sort((a, b) => a.order - b.order)
  const pinned = profile.pinnedLinkId ? activeLinks.find((l) => l.id === profile.pinnedLinkId) : undefined

  const openLink = (id: string, url: string) => {
    incrementClicks(id)
    Linking.openURL(url).catch(() => {})
  }

  const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact', 'custom']
  const CATEGORY_TITLE: Record<LinkCategory, string> = {
    social: 'Social', portfolio: 'Portfolio', contact: 'Contact', custom: 'Custom',
  }
  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: activeLinks.filter((l) => l.category === cat),
  })).filter((g) => g.items.length > 0)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          {/* header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <Text style={{ fontSize: 18 }}>👁️</Text>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>My Wallet</Text>
            <Text style={{ fontSize: 18 }}>➤</Text>
          </View>

          {/* profile card */}
          <Card style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 18, color: t.textPrimary }}>
                  {profile.name}
                </Text>
                <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 12, color: t.textSecondary }}>
                  @{profile.username}
                </Text>
              </View>
              <Avatar uri={profile.avatar || undefined} name={profile.name} size={56} shape={profile.avatarShape} />
            </View>
            {profile.bio ? (
              <Text
                style={{
                  fontFamily: 'Poppins_400Regular',
                  fontSize: 13,
                  color: t.textSecondary,
                  marginTop: 8,
                }}
              >
                {profile.bio}
              </Text>
            ) : null}
            {profile.tags.length > 0 ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
                {profile.tags.map((tag) => (
                  <TagChip key={tag} label={tag} />
                ))}
              </View>
            ) : null}
            <View
              style={{
                marginTop: 12,
                paddingTop: 10,
                borderTopWidth: 1,
                borderTopColor: t.border,
              }}
            >
              <StatusBadge status={profile.status} />
            </View>
          </Card>

          {/* add new */}
          <Card style={{ marginBottom: 14 }}>
            <Pressable
              onPress={() => router.push('/link/add')}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <View>
                <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                  Add new link
                </Text>
                <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}>
                  Social, portfolio, contact
                </Text>
              </View>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: t.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 20, color: t.textPrimary }}>+</Text>
              </View>
            </Pressable>
          </Card>

          {/* pinned */}
          {pinned ? (
            <Card style={{ marginBottom: 14, borderWidth: 1, borderColor: t.accent }}>
              <Text
                style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 12, color: t.textSecondary, marginBottom: 6 }}
              >
                Pinned
              </Text>
              <LinkRow
                link={pinned}
                onPress={() => openLink(pinned.id, pinned.url)}
                onAction={() => router.push(`/link/${pinned.id}`)}
              />
            </Card>
          ) : null}

          {/* links */}
          {activeLinks.length === 0 ? (
            <Card style={{ marginBottom: 14 }}>
              <EmptyState
                icon="🔗"
                title="No links yet"
                subtitle="Add your first link to start sharing your profile."
                ctaLabel="Add a link"
                onCtaPress={() => router.push('/link/add')}
              />
            </Card>
          ) : (
            <Card style={{ marginBottom: 14 }}>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              >
                <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary }}>
                  {activeLinks.length} active link{activeLinks.length > 1 ? 's' : ''}
                </Text>
                {activeLinks.length > 1 ? (
                  <Pressable onPress={() => router.push('/link/reorder')}>
                    <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 12, color: t.textSecondary }}>
                      Reorder
                    </Text>
                  </Pressable>
                ) : null}
              </View>
              {grouped.map((g) => (
                <View key={g.cat}>
                  <SectionHeader title={CATEGORY_TITLE[g.cat].toUpperCase()} />
                  {g.items.map((link: Link) => (
                    <LinkRow
                      key={link.id}
                      link={link}
                      onPress={() => openLink(link.id, link.url)}
                      onAction={() => router.push(`/link/${link.id}`)}
                    />
                  ))}
                </View>
              ))}
            </Card>
          )}

          <PillButton label="💎  Upgrade now" variant="accent" onPress={() => {}} style={{ marginTop: 4 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
