import React, { useEffect } from 'react'
import { Linking } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { ProfileCard } from '../../components/ProfileCard'
import { LinkRow } from '../../components/LinkRow'
import { PillButton } from '../../components/PillButton'
import { EmptyState } from '../../components/EmptyState'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { discoverySeed } from '../../services/discoverySeed'
import { Link } from '../../types'
import * as S from './[username].styles'

export default function PublicProfile() {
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
      <S.Screen>
        <S.SafeCentered>
          <EmptyState icon="search" title="Wallet not found" subtitle={`No wallet for @${username}`} />
        </S.SafeCentered>
      </S.Screen>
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
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.ProfileWrap>
            <ProfileCard profile={profile} />
          </S.ProfileWrap>

          {links.length > 0 ? (
            <S.LinksWrap>
              {links.map((link) => (
                <S.LinkItem key={link.id}>
                  <LinkRow link={link} onPress={() => onLinkPress(link)} />
                </S.LinkItem>
              ))}
            </S.LinksWrap>
          ) : null}

          <PillButton label="Create my own Wallet" variant="accent" onPress={() => router.replace('/' as any)} />
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
