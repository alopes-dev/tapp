import React from 'react'
import { View, Text } from 'react-native'
import { ProfileStatus } from '../types'

const LABELS: Record<ProfileStatus, string> = {
  open: 'Open to work',
  freelance: 'Available for freelance',
  unavailable: 'Not available',
}
const DOT: Record<ProfileStatus, string> = {
  open: '#3FB950',
  freelance: '#D29922',
  unavailable: '#8B949E',
}

export function StatusBadge({ status }: { status: ProfileStatus }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(0,0,0,0.04)',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
      }}
    >
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: DOT[status], marginRight: 6 }} />
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: '#444' }}>{LABELS[status]}</Text>
    </View>
  )
}
