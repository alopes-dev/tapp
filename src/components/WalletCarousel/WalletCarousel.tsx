import React, { useCallback, useRef } from 'react'
import { FlatList, useWindowDimensions, ViewToken } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { WalletCard } from '../WalletCard/WalletCard'
import { PaginationDots } from '../PaginationDots/PaginationDots'
import { Wallet } from '../../types'
import * as S from './WalletCarousel.styles'

type Item = Wallet | { __add: true }

export function WalletCarousel({
  wallets,
  activeIndex,
  onActiveIndexChange,
  onToggleDirect,
  onAddWallet,
  onCardPress,
}: {
  wallets: Wallet[]
  activeIndex: number
  onActiveIndexChange: (index: number) => void
  onToggleDirect: (walletId: string, value: boolean) => void
  onAddWallet: () => void
  onCardPress: (walletId: string) => void
}) {
  const theme = useTheme()
  const { width } = useWindowDimensions()
  const pageWidth = width
  const cardWidth = width - 32
  const data: Item[] = [...wallets, { __add: true }]

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 }).current
  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    const idx = viewableItems[0]?.index
    if (typeof idx === 'number') onActiveIndexChange(idx)
  }).current

  const renderItem = useCallback(
    ({ item }: { item: Item }) => (
      <S.Page $w={pageWidth}>
        {'__add' in item ? (
          <S.AddCard
            $w={cardWidth}
            onPress={onAddWallet}
            accessibilityRole="button"
            accessibilityLabel="Add new wallet"
          >
            <Ionicons name="add" size={32} color={theme.colors.textSecondary} />
            <S.AddLabel>Add new wallet</S.AddLabel>
          </S.AddCard>
        ) : (
          <WalletCard
            wallet={item}
            width={cardWidth}
            onToggleDirect={(v) => onToggleDirect(item.id, v)}
            onPress={() => onCardPress(item.id)}
          />
        )}
      </S.Page>
    ),
    [pageWidth, cardWidth, theme, onAddWallet, onToggleDirect, onCardPress]
  )

  return (
    <>
      <FlatList
        data={data}
        keyExtractor={(item) => ('__add' in item ? 'add' : item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        renderItem={renderItem}
      />
      <S.DotsWrap>
        <PaginationDots count={data.length} activeIndex={activeIndex} />
      </S.DotsWrap>
    </>
  )
}
