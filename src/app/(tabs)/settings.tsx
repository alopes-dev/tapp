import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'

function Row({ label, onPress }: { label: string; onPress?: () => void }) {
  const t = useTheme()
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}
    >
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 14, color: t.textPrimary }}>{label}</Text>
      <Text style={{ fontSize: 16, color: t.textSecondary }}>›</Text>
    </Pressable>
  )
}

export default function Settings() {
  const t = useTheme()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 20, color: t.textPrimary, marginBottom: 14 }}>
            Settings
          </Text>
          <Card>
            <Row label="Edit profile" onPress={() => router.push('/profile/edit' as any)} />
            <View style={{ height: 1, backgroundColor: t.border }} />
            <Row label="Share my wallet" onPress={() => router.push('/share' as any)} />
          </Card>
          <Text
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary, textAlign: 'center', marginTop: 20 }}
          >
            Link Wallet · v1
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
