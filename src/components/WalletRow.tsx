import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Profile } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'
import { Avatar } from './Avatar'

export function WalletRow({
  profile,
  following,
  onPress,
  onToggleFollow,
  followTestID,
}: {
  profile: Profile
  following: boolean
  onPress: () => void
  onToggleFollow: () => void
  followTestID?: string
}) {
  const t = useTheme()
  return (
    <Card style={{ marginBottom: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        >
          <Avatar uri={profile.avatar || undefined} name={profile.name} size={44} shape={profile.avatarShape} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
              {profile.name}
            </Text>
            <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}>
              @{profile.username}
            </Text>
          </View>
        </Pressable>
        <Pressable
          testID={followTestID}
          onPress={onToggleFollow}
          accessibilityRole="button"
          style={{
            backgroundColor: following ? t.border : t.buttonBg,
            borderRadius: 20,
            paddingHorizontal: 14,
            paddingVertical: 7,
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins_600SemiBold',
              fontSize: 12,
              color: following ? t.textPrimary : t.buttonText,
            }}
          >
            {following ? 'Following' : 'Follow'}
          </Text>
        </Pressable>
      </View>
    </Card>
  )
}
