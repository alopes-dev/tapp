import React, { useRef } from 'react'
import { View, Share } from 'react-native'
import { useRouter } from 'expo-router'
import QRCode from 'react-native-qrcode-svg'
import * as Clipboard from 'expo-clipboard'
import * as Sharing from 'expo-sharing'
import { captureRef } from 'react-native-view-shot'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PillButton } from '../../components/PillButton'
import { useProfileStore } from '../../store/profileStore'
import { buildProfileUrl } from '../../services/deeplink'
import * as S from './index.styles'

export default function ShareScreen() {
  const theme = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const cardRef = useRef<View>(null)

  if (!profile) return null
  const link = buildProfileUrl(profile.username)

  const onCopy = async () => {
    await Clipboard.setStringAsync(link)
  }

  const onShare = async () => {
    await Share.share({ message: `Check out my Link Wallet: ${link}`, url: link })
  }

  const onSaveImage = async () => {
    try {
      const uri = await captureRef(cardRef, { format: 'png', quality: 1 })
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri)
      }
    } catch {
      // capture/share failures are non-fatal
    }
  }

  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.HeaderRow>
            <S.BackButton onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
            </S.BackButton>
            <S.HeaderTitle>Share wallet</S.HeaderTitle>
          </S.HeaderRow>

          {/* capturable QR card */}
          <S.QrCard ref={cardRef} collapsable={false}>
            <S.QrName>{profile.name}</S.QrName>
            <S.QrUser>@{profile.username}</S.QrUser>
            <S.QrBox>
              <QRCode value={link} size={200} backgroundColor="#FFFFFF" color="#1A1A1A" />
            </S.QrBox>
            <S.QrLink>{link}</S.QrLink>
          </S.QrCard>

          <PillButton label="Copy link" onPress={onCopy} style={S.ButtonGap} />
          <PillButton label="Share link" variant="accent" onPress={onShare} style={S.ButtonGap} />
          <PillButton label="Save as image" onPress={onSaveImage} style={S.ButtonGap} />

          <S.NfcCard>
            <S.NfcRow>
              <S.NfcLeft>
                <Ionicons name="radio-outline" size={18} color={theme.colors.text} />
                <S.NfcLabel>NFC bump</S.NfcLabel>
              </S.NfcLeft>
              <S.NfcSoon>Coming soon</S.NfcSoon>
            </S.NfcRow>
          </S.NfcCard>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
