import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PillButton } from '../../components/PillButton'

export default function Welcome() {
  const t = useTheme()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1, padding: 16 }}>
        {/* hero */}
        <View
          style={{
            flex: 1,
            borderRadius: 28,
            backgroundColor: '#cfd4d8',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 64 }}>💳</Text>
        </View>
        <Card style={{ padding: 24 }}>
          <Text
            style={{
              fontFamily: 'Poppins_800ExtraBold',
              fontSize: 28,
              lineHeight: 34,
              color: t.textPrimary,
              marginBottom: 20,
            }}
          >
            Smart is your{'\n'}Digital Business Card
          </Text>
          <PillButton label="Get started" onPress={() => router.push('/onboarding/setup' as any)} />
        </Card>
      </SafeAreaView>
    </View>
  )
}
