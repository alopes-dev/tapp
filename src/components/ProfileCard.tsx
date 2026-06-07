import React from 'react'
import { Pressable } from 'react-native'
import { Profile } from '../types'
import { Card } from './Card'
import { Avatar } from './Avatar'
import { TagChip } from './TagChip'
import { StatusBadge } from './StatusBadge'
import * as S from './ProfileCard.styles'

export function ProfileCard({ profile, onPress }: { profile: Profile; onPress?: () => void }) {
  const body = (
    <>
      <S.Header>
        <S.HeaderText>
          <S.Name>{profile.name}</S.Name>
          <S.Username>@{profile.username}</S.Username>
        </S.HeaderText>
        <Avatar uri={profile.avatar || undefined} name={profile.name} size={56} shape={profile.avatarShape} />
      </S.Header>
      {profile.bio ? <S.Bio>{profile.bio}</S.Bio> : null}
      {profile.tags.length > 0 ? (
        <S.Tags>
          {profile.tags.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </S.Tags>
      ) : null}
      <S.Divider>
        <StatusBadge status={profile.status} />
      </S.Divider>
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
