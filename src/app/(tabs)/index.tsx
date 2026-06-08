import React, { useEffect } from 'react'
import { Pressable, Linking } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { WalletCarousel } from '../../components/WalletCarousel/WalletCarousel'
import { ActiveLinksCard } from '../../components/ActiveLinksCard/ActiveLinksCard'
import { RecentConnections } from '../../components/RecentConnections/RecentConnections'
import { EmptyState } from '../../components/EmptyState'
import { LinkRow } from '../../components/LinkRow'
import { SectionHeader } from '../../components/SectionHeader'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { useWalletsStore } from '../../store/walletsStore'
import { discoverySeed } from '../../services/discoverySeed'
import { LinkCategory, Link, WalletLink, Connection } from '../../types'
import * as S from './index.styles'

export default function Home() {
  const theme = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const links = useLinksStore((s) => s.links)
  const incrementClicks = useLinksStore((s) => s.incrementClicks)
  const recordLinkClick = useAnalyticsStore((s) => s.recordLinkClick)
  const wallets = useWalletsStore((s) => s.wallets)
  const activeId = useWalletsStore((s) => s.activeId)
  const ensureSeeded = useWalletsStore((s) => s.ensureSeeded)
  const syncPrimaryIdentity = useWalletsStore((s) => s.syncPrimaryIdentity)
  const setActive = useWalletsStore((s) => s.setActive)
  const setDirectMode = useWalletsStore((s) => s.setDirectMode)
  const addWallet = useWalletsStore((s) => s.addWallet)

  const activeLinks = links.filter((l) => l.active).sort((a, b) => a.order - b.order)

  // Seed the primary wallet (identity + links + connections) once; keep identity synced.
  useEffect(() => {
    if (!profile) return
    if (wallets.length === 0) {
      const seedLinks: WalletLink[] = activeLinks.map((l) => ({
        id: l.id, walletId: '', category: l.category, platform: l.platform, label: l.label,
        url: l.url, icon: l.icon, iconColor: '#FFFFFF', active: l.active, clicks: l.clicks, order: l.order,
      }))
      const seedConns: Connection[] = discoverySeed.map((w) => ({
        id: w.profile.username, walletId: '', name: w.profile.name, avatar: w.profile.avatar,
        location: 'Los Angeles, CA', connectedAt: '2026-01-01T00:00:00.000Z',
      }))
      ensureSeeded({
        type: 'business', label: 'Business', sublabel: 'profile',
        name: profile.name, bio: profile.bio, avatar: profile.avatar, directMode: true,
        cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF',
        links: seedLinks, connections: seedConns,
      })
    } else {
      syncPrimaryIdentity({ name: profile.name, bio: profile.bio, avatar: profile.avatar })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, links])

  if (!profile) return null

  const activeWallet = wallets.find((w) => w.id === activeId) ?? wallets[0]
  const activeIndex = Math.max(0, wallets.findIndex((w) => w.id === activeWallet?.id))
  const social = (activeWallet?.links ?? []).filter((l) => l.category === 'social')
  const activeSocialCount = social.filter((l) => l.active).length
  const socialPlatforms = social.map((l) => l.platform).slice(0, 4)
  const recent = (activeWallet?.connections ?? []).slice(0, 3)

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
  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: activeLinks.filter((l) => l.category === cat && l.id !== profile.pinnedLinkId),
  })).filter((g) => g.items.length > 0)

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Header>
            <Pressable testID="preview-button" onPress={() => router.push(`/u/${profile.username}` as any)} hitSlop={8}>
              <Ionicons name="eye-outline" size={20} color={theme.colors.text} />
            </Pressable>
            <S.HeaderTitle>Home</S.HeaderTitle>
            <Pressable testID="share-button" onPress={() => router.push('/share' as any)} hitSlop={8}>
              <Ionicons name="paper-plane-outline" size={20} color={theme.colors.text} />
            </Pressable>
          </S.Header>

          <S.CarouselWrap>
            <WalletCarousel
              wallets={wallets}
              activeIndex={activeIndex}
              onActiveIndexChange={(i) => {
                if (i < wallets.length) setActive(wallets[i].id)
              }}
              onToggleDirect={(id, v) => setDirectMode(id, v)}
              onAddWallet={() =>
                addWallet({ name: profile.name, type: 'personal', label: 'Personal', sublabel: 'profile', bio: profile.bio, avatar: profile.avatar })
              }
              onCardPress={(id) => router.push(`/wallet/${id}` as any)}
            />
          </S.CarouselWrap>

          <S.AddCard>
            <S.AddRow>
              <S.AddCol>
                <S.AddTitle>Add New</S.AddTitle>
                <S.AddSub>Add new link as a business or personal branding</S.AddSub>
              </S.AddCol>
              <S.AddCircle
                testID="add-link-button"
                onPress={() => router.push('/link/add' as any)}
                accessibilityRole="button"
                accessibilityLabel="Add new link"
              >
                <Ionicons name="add" size={22} color={theme.colors.text} />
              </S.AddCircle>
            </S.AddRow>
          </S.AddCard>

          <S.BottomRow>
            <ActiveLinksCard
              count={activeSocialCount}
              platforms={socialPlatforms}
              onUpgrade={() => router.push('/(tabs)/settings' as any)}
            />
            <RecentConnections
              connections={recent.map((c) => ({ id: c.id, name: c.name, location: c.location, avatar: c.avatar }))}
              onPress={(id) => router.push(`/u/${id}` as any)}
            />
          </S.BottomRow>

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
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
