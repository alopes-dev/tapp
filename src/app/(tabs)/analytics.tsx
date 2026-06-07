import React from 'react'
import { Card } from '../../components/Card'
import { StatCard } from '../../components/StatCard'
import { PlatformIcon } from '../../components/PlatformIcon'
import { EmptyState } from '../../components/EmptyState'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { useLinksStore } from '../../store/linksStore'
import * as S from './analytics.styles'

function formatDate(iso: string | null): string {
  if (!iso) return 'Never'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return 'Never'
  return d.toLocaleDateString()
}

export default function Analytics() {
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
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Title>Analytics</S.Title>

          {!hasActivity ? (
            <Card>
              <EmptyState
                icon="bar-chart-outline"
                title="No activity yet"
                subtitle="Share your wallet — views and link taps will show up here."
              />
            </Card>
          ) : (
            <>
              <S.StatRow>
                <StatCard label="Profile views" value={String(profileViews)} />
                <StatCard label="Total taps" value={String(totalClicks)} />
              </S.StatRow>

              <S.StatBlock>
                <S.Caption>Top link</S.Caption>
                <S.BigValue>{topId ? labelFor(topId) : '—'}</S.BigValue>
              </S.StatBlock>

              <S.StatBlock>
                <S.Caption>Last viewed</S.Caption>
                <S.BigValue>{formatDate(lastViewedAt)}</S.BigValue>
              </S.StatBlock>

              {breakdown.length > 0 ? (
                <Card>
                  <S.SectionTitle>Clicks by link</S.SectionTitle>
                  {breakdown.map(([id, count]) => (
                    <S.BreakdownRow key={id}>
                      <PlatformIcon platform={platformFor(id)} size={32} />
                      <S.BreakdownLabel>{labelFor(id)}</S.BreakdownLabel>
                      <S.BreakdownCount>{count}</S.BreakdownCount>
                    </S.BreakdownRow>
                  ))}
                </Card>
              ) : null}
            </>
          )}
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
