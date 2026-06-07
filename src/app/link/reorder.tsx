import React from 'react'
import { Pressable } from 'react-native'
import DraggableFlatList from 'react-native-draggable-flatlist'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { Link } from '../../types'
import * as S from './reorder.styles'

export default function Reorder() {
  const theme = useTheme()
  const router = useRouter()
  const links = useLinksStore((s) => s.links)
  const reorder = useLinksStore((s) => s.reorder)
  const data = [...links].sort((a, b) => a.order - b.order)

  return (
    <S.Screen>
      <S.Safe>
        <S.Header>
          <S.HeaderTitle>Reorder links</S.HeaderTitle>
          <Pressable onPress={() => router.back()}>
            <S.DoneText>Done</S.DoneText>
          </Pressable>
        </S.Header>
        <DraggableFlatList
          data={data}
          keyExtractor={(item: Link) => item.id}
          onDragEnd={({ data: next }: { data: Link[] }) => reorder(next.map((l) => l.id))}
          contentContainerStyle={S.ListContent}
          renderItem={({ item, drag, isActive }: { item: Link; drag: () => void; isActive: boolean }) => (
            <S.Item $active={isActive} onLongPress={drag} delayLongPress={150}>
              <PlatformIcon platform={item.platform} size={34} />
              <S.ItemLabel>{item.label}</S.ItemLabel>
              <Ionicons name="reorder-three" size={20} color={theme.colors.textSecondary} />
            </S.Item>
          )}
        />
      </S.Safe>
    </S.Screen>
  )
}
