import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Profile } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { Card } from './Card'
import { Avatar } from './Avatar'
import { TagChip } from './TagChip'
import { StatusBadge } from './StatusBadge'

export function ProfileCard({ profile, onPress }: { profile: Profile; onPress?: () => void }) {
  const t = useTheme()
  const body = (
    <>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 18, color: t.textPrimary }}>
            {profile.name}
          </Text>
          <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 12, color: t.textSecondary }}>
            @{profile.username}
          </Text>
        </View>
        <Avatar uri={profile.avatar || undefined} name={profile.name} size={56} shape={profile.avatarShape} />
      </View>
      {profile.bio ? (
        <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 13, color: t.textSecondary, marginTop: 8 }}>
          {profile.bio}
        </Text>
      ) : null}
      {profile.tags.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
          {profile.tags.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </View>
      ) : null}
      <View style={{ marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: t.border }}>
        <StatusBadge status={profile.status} />
      </View>
    </>
  )
  if (onPress) {
    return (
      <Card>
        <Pressable onPress={onPress} accessibilityRole="button">
          {body}
        </Pressable>
      </Card>
    )
  }
  return <Card>{body}</Card>
}
