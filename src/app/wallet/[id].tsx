import React from 'react'
import { Alert, Linking } from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../../components/Avatar'
import { WalletLinkRow } from '../../components/WalletLinkRow/WalletLinkRow'
import { ConnectionRow } from '../../components/ConnectionRow/ConnectionRow'
import { EmptyState } from '../../components/EmptyState'
import { useWalletsStore } from '../../store/walletsStore'
import * as S from './[id].styles'

export default function WalletDetail() {
  const theme = useTheme()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const wallet = useWalletsStore((s) => s.wallets.find((w) => w.id === id))
  const updateLink = useWalletsStore((s) => s.updateLink)
  const deleteLink = useWalletsStore((s) => s.deleteLink)
  const removeConnection = useWalletsStore((s) => s.removeConnection)
  const deleteWallet = useWalletsStore((s) => s.deleteWallet)

  if (!wallet) {
    return (
      <S.Screen>
        <S.Safe>
          <S.NotFound>
            <S.NotFoundText>Wallet not found</S.NotFoundText>
          </S.NotFound>
        </S.Safe>
      </S.Screen>
    )
  }

  const walletLinks = wallet.links ?? []
  const walletConnections = wallet.connections ?? []

  const onEdit = () => router.push(`/wallet/edit?id=${wallet.id}` as any)
  const onDelete = () => {
    Alert.alert('Delete wallet', `Delete "${wallet.label}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteWallet(wallet.id)
          router.replace('/(tabs)' as any)
        },
      },
    ])
  }
  const onLinkMenu = (linkId: string, active: boolean) => {
    Alert.alert('Link', '', [
      { text: active ? 'Set inactive' : 'Set active', onPress: () => updateLink(wallet.id, linkId, { active: !active }) },
      { text: 'Delete', style: 'destructive', onPress: () => deleteLink(wallet.id, linkId) },
      { text: 'Cancel', style: 'cancel' },
    ])
  }
  const onConnMenu = (connId: string) => {
    Alert.alert('Connection', '', [
      { text: 'View profile', onPress: () => router.push(`/u/${connId}` as any) },
      { text: 'Remove connection', style: 'destructive', onPress: () => removeConnection(wallet.id, connId) },
      { text: 'Cancel', style: 'cancel' },
    ])
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Header>
            <S.CircleBtn onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back">
              <Ionicons name="chevron-back" size={20} color={theme.colors.text} />
            </S.CircleBtn>
            <S.Title>Wallet Detail</S.Title>
            <S.CircleBtn testID="wallet-options" onPress={onEdit} accessibilityRole="button" accessibilityLabel="Wallet options">
              <Ionicons name="ellipsis-vertical" size={18} color={theme.colors.text} />
            </S.CircleBtn>
          </S.Header>

          <S.ProfileCard>
            <Avatar uri={wallet.avatar || undefined} name={wallet.name} size={64} shape="circle" />
            <S.Name>{wallet.name}</S.Name>
            {wallet.bio ? <S.Bio>{wallet.bio}</S.Bio> : null}
            <S.Badge>
              <S.BadgeText>{wallet.label}</S.BadgeText>
            </S.Badge>
            <S.Pills>
              <S.Pill>
                <S.PillText>{walletConnections.length} Connected</S.PillText>
              </S.Pill>
              <S.Pill>
                <S.PillText>{walletLinks.length} Links</S.PillText>
              </S.Pill>
            </S.Pills>
          </S.ProfileCard>

          <S.SectionRow>
            <S.SectionTitle>Links</S.SectionTitle>
            <S.AddPill onPress={() => router.push(`/link/add?walletId=${wallet.id}` as any)} accessibilityRole="button" accessibilityLabel="Add link">
              <Ionicons name="add" size={14} color={theme.colors.onAccent} />
              <S.AddPillText>Add</S.AddPillText>
            </S.AddPill>
          </S.SectionRow>
          {walletLinks.length === 0 ? (
            <EmptyState
              icon="link-outline"
              title="No links added yet"
              ctaLabel="Add Link"
              onCtaPress={() => router.push(`/link/add?walletId=${wallet.id}` as any)}
            />
          ) : (
            walletLinks.map((l) => (
              <WalletLinkRow
                key={l.id}
                link={l}
                onOpen={() => Linking.openURL(l.url).catch(() => {})}
                onMenu={() => onLinkMenu(l.id, l.active)}
              />
            ))
          )}

          <S.SectionRow>
            <S.SectionTitle>Recent Connections</S.SectionTitle>
          </S.SectionRow>
          {walletConnections.length === 0 ? (
            <EmptyState icon="people-outline" title="No connections yet" />
          ) : (
            walletConnections.map((c) => <ConnectionRow key={c.id} connection={c} onMenu={() => onConnMenu(c.id)} />)
          )}
        </S.Scroll>

        <S.ActionsBar>
          <S.EditBtn onPress={onEdit} accessibilityRole="button">
            <S.EditText>Edit Wallet</S.EditText>
          </S.EditBtn>
          <S.DeleteBtn onPress={onDelete} accessibilityRole="button">
            <S.DeleteText>Delete Wallet</S.DeleteText>
          </S.DeleteBtn>
        </S.ActionsBar>
      </S.Safe>
    </S.Screen>
  )
}
