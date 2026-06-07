import React, { useState } from 'react'
import { FlatList, useWindowDimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { WalletCard } from '../WalletCard/WalletCard'
import { PaginationDots } from '../PaginationDots/PaginationDots'
import { Wallet } from '../../types'
import * as S from './WalletCarousel.styles'

type Item = Wallet | { __add: true }

export function WalletCarousel({
  wallets,
  onActiveIndexChange,
  onToggleDirect,
  onAddWallet,
}: {
  wallets: Wallet[]
  onActiveIndexChange: (index: number) => void
  onToggleDirect: (walletId: string, value: boolean) => void
  onAddWallet: () => void
}) {
  const theme = useTheme()
  const { width } = useWindowDimensions()
  const pageWidth = width
  const cardWidth = width - 32
  const [index, setIndex] = useState(0)
  const data: Item[] = [...wallets, { __add: true }]

  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / pageWidth)
    if (i !== index) {
      setIndex(i)
      onActiveIndexChange(i)
    }
  }

  return (
    <>
      <FlatList
        data={data}
        keyExtractor={(item) => ('__add' in item ? 'add' : item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onEnd}
        renderItem={({ item }) => (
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
              <WalletCard wallet={item} width={cardWidth} onToggleDirect={(v) => onToggleDirect(item.id, v)} />
            )}
          </S.Page>
        )}
      />
      <S.DotsWrap>
        <PaginationDots count={data.length} activeIndex={index} />
      </S.DotsWrap>
    </>
  )
}
