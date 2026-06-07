import React from 'react'
import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { StatCard } from '../../components/StatCard'
import { PlatformIcon } from '../../components/PlatformIcon'
import { EmptyState } from '../../components/EmptyState'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { useLinksStore } from '../../store/linksStore'

function formatDate(iso: string | null): string {
  if (!iso) return 'Never'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return 'Never'
  return d.toLocaleDateString()
}

export default function Analytics() {
  const t = useTheme()
  const profileViews = useAnalyticsStore((s) => s.profileViews)
  const lastViewedAt = useAnalyticsStore((s) => s.lastViewedAt)
  const linkClicks = useAnalyticsStore((s) => s.linkClicks)
  const topLinkId = useAnalyticsStore((s) => s.topLinkId)
  const links = useLinksStore((s) => s.links)

  const totalClicks = Object.values(linkClicks).reduce((sum, n) => sum + n, 0)
  const hasActivity = profileViews > 0 || totalClicks > 0

  const labelFor = (id: string) => links.find((l) => l.id === id)?.label ?? 'Unknown link'
  const platformFor = (id: string) => links.find((l) => l.id === id)?.platform ?? 'custom'
  const topId = topLinkId()
  const breakdown = Object.entries(linkClicks).sort((a, b) => b[1] - a[1])

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 14 }}>
            Analytics
          </Text>

          {!hasActivity ? (
            <Card>
              <EmptyState
                icon="📊"
                title="No activity yet"
                subtitle="Share your wallet — views and link taps will show up here."
              />
            </Card>
          ) : (
            <>
              <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
                <StatCard label="Profile views" value={String(profileViews)} />
                <StatCard label="Total taps" value={String(totalClicks)} />
              </View>

              <Card style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary }}>
                  Top link
                </Text>
                <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginTop: 2 }}>
                  {topId ? labelFor(topId) : '—'}
                </Text>
              </Card>

              <Card style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary }}>
                  Last viewed
                </Text>
                <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginTop: 2 }}>
                  {formatDate(lastViewedAt)}
                </Text>
              </Card>

              {breakdown.length > 0 ? (
                <Card>
                  <Text
                    style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 10 }}
                  >
                    Clicks by link
                  </Text>
                  {breakdown.map(([id, count]) => (
                    <View
                      key={id}
                      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                    >
                      <PlatformIcon platform={platformFor(id)} size={32} />
                      <Text
                        style={{ flex: 1, fontFamily: 'Poppins_500Medium', fontSize: 14, color: t.textPrimary, marginLeft: 12 }}
                      >
                        {labelFor(id)}
                      </Text>
                      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 14, color: t.textPrimary }}>
                        {count}
                      </Text>
                    </View>
                  ))}
                </Card>
              ) : null}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
