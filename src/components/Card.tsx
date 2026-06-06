import React from 'react'
import { View, ViewProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export function Card({ style, children, ...rest }: ViewProps) {
  const t = useTheme()
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: t.surface,
          borderRadius: t.cardRadius,
          padding: 16,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
          elevation: 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}
