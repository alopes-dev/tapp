import React from 'react'
import { Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'

export function StatCard({ label, value }: { label: string; value: string }) {
  const t = useTheme()
  return (
    <Card style={{ flex: 1 }}>
      <Text style={{ fontFamily: 'Poppins_800ExtraBold', fontSize: 28, color: t.textPrimary }}>{value}</Text>
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary, marginTop: 2 }}>
        {label}
      </Text>
    </Card>
  )
}
