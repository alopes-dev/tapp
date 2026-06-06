import React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../theme/ThemeProvider'
import { EmptyState } from '../../components/EmptyState'

export default function Analytics() {
  const t = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1, justifyContent: 'center' }}>
        <EmptyState icon="📊" title="Analytics" subtitle="Coming soon" />
      </SafeAreaView>
    </View>
  )
}
