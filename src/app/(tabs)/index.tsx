import React from 'react'
import { Pressable, Linking } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { ProfileCard } from '../../components/ProfileCard'
import { EmptyState } from '../../components/EmptyState'
import { LinkRow } from '../../components/LinkRow'
import { SectionHeader } from '../../components/SectionHeader'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { LinkCategory, Link } from '../../types'
import * as S from './index.styles'

export default function Home() {
  const theme = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const links = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)
  const recordLinkClick = useAnalyticsStore((s) => s.recordLinkClick)

  if (!profile) return null

  const activeLinks = links.filter((l) => l.active).sort((a, b) => a.order - b.order)
  const pinned = profile.pinnedLinkId ? activeLinks.find((l) => l.id === profile.pinnedLinkId) : undefined

  const openLink = (id: string, url: string) => {
    incrementClicks(id)
    recordLinkClick(id)
    Linking.openURL(url).catch(() => {})
  }

  const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact', 'custom']
  const CATEGORY_TITLE: Record<LinkCategory, string> = {
    social: 'Social', portfolio: 'Portfolio', contact: 'Contact', custom: 'Custom',
  }
  // Exclude the pinned link from the category sections — it is already shown
  // in the Pinned card above, so it should not appear twice.
  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: activeLinks.filter((l) => l.category === cat && l.id !== profile.pinnedLinkId),
  })).filter((g) => g.items.length > 0)

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          {/* header */}
          <S.Header>
            <Pressable testID="preview-button" onPress={() => router.push(`/u/${profile.username}` as any)} hitSlop={8}>
              <Ionicons name="eye-outline" size={20} color={theme.colors.text} />
            </Pressable>
            <S.HeaderTitle>My Wallet</S.HeaderTitle>
            <Pressable testID="share-button" onPress={() => router.push('/share' as any)} hitSlop={8}>
              <Ionicons name="paper-plane-outline" size={20} color={theme.colors.text} />
            </Pressable>
          </S.Header>

          {/* profile card */}
          <S.ProfileWrap>
            <ProfileCard profile={profile} onPress={() => router.push('/profile/edit' as any)} />
          </S.ProfileWrap>

          {/* add new */}
          <S.AddCard>
            <S.AddRow onPress={() => router.push('/link/add' as any)}>
              <S.AddCol>
                <S.AddTitle>Add new link</S.AddTitle>
                <S.AddSub>Social, portfolio, contact</S.AddSub>
              </S.AddCol>
              <S.AddCircle>
                <Ionicons name="add" size={20} color={theme.colors.text} />
              </S.AddCircle>
            </S.AddRow>
          </S.AddCard>

          {/* pinned */}
          {pinned ? (
            <S.PinnedCard>
              <S.PinnedLabel>Pinned</S.PinnedLabel>
              <LinkRow
                link={pinned}
                onPress={() => openLink(pinned.id, pinned.url)}
                onAction={() => router.push(`/link/${pinned.id}` as any)}
              />
            </S.PinnedCard>
          ) : null}

          {/* links */}
          {activeLinks.length === 0 ? (
            <S.LinksCard>
              <EmptyState
                icon="link"
                title="No links yet"
                subtitle="Add your first link to start sharing your profile."
                ctaLabel="Add a link"
                onCtaPress={() => router.push('/link/add' as any)}
              />
            </S.LinksCard>
          ) : (
            <S.LinksCard>
              <S.LinksHeader>
                <S.LinksCount>
                  {activeLinks.length} active link{activeLinks.length > 1 ? 's' : ''}
                </S.LinksCount>
                {activeLinks.length > 1 ? (
                  <Pressable onPress={() => router.push('/link/reorder' as any)}>
                    <S.ReorderText>Reorder</S.ReorderText>
                  </Pressable>
                ) : null}
              </S.LinksHeader>
              {grouped.map((g) => (
                <React.Fragment key={g.cat}>
                  <SectionHeader title={CATEGORY_TITLE[g.cat].toUpperCase()} />
                  {g.items.map((link: Link) => (
                    <LinkRow
                      key={link.id}
                      link={link}
                      onPress={() => openLink(link.id, link.url)}
                      onAction={() => router.push(`/link/${link.id}` as any)}
                    />
                  ))}
                </React.Fragment>
              ))}
            </S.LinksCard>
          )}

          <S.UpgradeButton onPress={() => {}}>
            <Ionicons name="diamond-outline" size={16} color={theme.colors.onAccent} />
            <S.UpgradeText>Upgrade now</S.UpgradeText>
          </S.UpgradeButton>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
