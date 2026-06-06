import { View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export default function Index() {
  const t = useTheme()
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.background }}>
      <Text style={{ color: t.textPrimary, fontSize: 20, fontWeight: '700' }}>Link Wallet</Text>
      <Text style={{ color: t.textSecondary, marginTop: 8 }}>Foundation ready ✓</Text>
    </View>
  )
}
