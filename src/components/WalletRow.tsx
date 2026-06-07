import React from 'react'
import { Profile } from '../types'
import { Avatar } from './Avatar'
import * as S from './WalletRow.styles'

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
  return (
    <S.RowCard>
      <S.Row>
        <S.Main onPress={onPress} accessibilityRole="button">
          <Avatar uri={profile.avatar || undefined} name={profile.name} size={44} shape={profile.avatarShape} />
          <S.Info>
            <S.Name>{profile.name}</S.Name>
            <S.Username>@{profile.username}</S.Username>
          </S.Info>
        </S.Main>
        <S.FollowButton
          testID={followTestID}
          $following={following}
          onPress={onToggleFollow}
          accessibilityRole="button"
        >
          <S.FollowText $following={following}>{following ? 'Following' : 'Follow'}</S.FollowText>
        </S.FollowButton>
      </S.Row>
    </S.RowCard>
  )
}
