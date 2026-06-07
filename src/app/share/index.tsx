import React, { useRef } from 'react'
import { View, Text, ScrollView, Pressable, Share } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import QRCode from 'react-native-qrcode-svg'
import * as Clipboard from 'expo-clipboard'
import * as Sharing from 'expo-sharing'
import { captureRef } from 'react-native-view-shot'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PillButton } from '../../components/PillButton'
import { useProfileStore } from '../../store/profileStore'
import { buildProfileUrl } from '../../services/deeplink'

export default function ShareScreen() {
  const t = useTheme()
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
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Share wallet</Text>
          </View>

          {/* capturable QR card */}
          <View
            ref={cardRef}
            collapsable={false}
            style={{ backgroundColor: t.surface, borderRadius: t.cardRadius, padding: 24, alignItems: 'center', marginBottom: 20 }}
          >
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 18, color: t.textPrimary, marginBottom: 4 }}>
              {profile.name}
            </Text>
            <Text style={{ fontFamily: 'Poppins_400Regular', fontSize: 12, color: t.textSecondary, marginBottom: 16 }}>
              @{profile.username}
            </Text>
            <View style={{ backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16 }}>
              <QRCode value={link} size={200} backgroundColor="#FFFFFF" color="#1A1A1A" />
            </View>
            <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 12, color: t.textSecondary, marginTop: 16 }}>
              {link}
            </Text>
          </View>

          <PillButton label="Copy link" onPress={onCopy} style={{ marginBottom: 10 }} />
          <PillButton label="Share link" variant="accent" onPress={onShare} style={{ marginBottom: 10 }} />
          <PillButton label="Save as image" onPress={onSaveImage} style={{ marginBottom: 10 }} />

          <Card style={{ opacity: 0.6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                📡  NFC bump
              </Text>
              <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: t.textSecondary }}>
                Coming soon
              </Text>
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
