import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import DraggableFlatList from 'react-native-draggable-flatlist'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { Link } from '../../types'

export default function Reorder() {
  const t = useTheme()
  const router = useRouter()
  const links = useLinksStore((s) => s.links)
  const reorder = useLinksStore((s) => s.reorder)
  const data = [...links].sort((a, b) => a.order - b.order)

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 16,
          }}
        >
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>
            Reorder links
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>Done</Text>
          </Pressable>
        </View>
        <DraggableFlatList
          data={data}
          keyExtractor={(item: Link) => item.id}
          onDragEnd={({ data: next }: { data: Link[] }) => reorder(next.map((l) => l.id))}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item, drag, isActive }: { item: Link; drag: () => void; isActive: boolean }) => (
            <Pressable
              onLongPress={drag}
              delayLongPress={150}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: isActive ? t.border : t.surface,
                borderRadius: 16,
                padding: 12,
                marginBottom: 8,
              }}
            >
              <PlatformIcon platform={item.platform} size={34} />
              <Text
                style={{ flex: 1, fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary, marginLeft: 12 }}
              >
                {item.label}
              </Text>
              <Text style={{ fontSize: 18, color: t.textSecondary }}>≡</Text>
            </Pressable>
          )}
        />
      </SafeAreaView>
    </View>
  )
}
