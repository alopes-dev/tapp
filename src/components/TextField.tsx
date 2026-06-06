import React from 'react'
import { View, Text, TextInput, TextInputProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = TextInputProps & {
  label: string
  error?: string
}

export function TextField({ label, error, style, ...rest }: Props) {
  const t = useTheme()
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ color: t.textSecondary, fontFamily: 'Poppins_500Medium', fontSize: 12, marginBottom: 6 }}>
        {label}
      </Text>
      <TextInput
        placeholderTextColor={t.textSecondary}
        style={[
          {
            backgroundColor: t.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: error ? '#E5484D' : t.border,
            paddingHorizontal: 14,
            paddingVertical: 12,
            fontFamily: 'Poppins_400Regular',
            fontSize: 14,
            color: t.textPrimary,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <Text style={{ color: '#E5484D', fontFamily: 'Poppins_400Regular', fontSize: 11, marginTop: 4 }}>
          {error}
        </Text>
      ) : null}
    </View>
  )
}
