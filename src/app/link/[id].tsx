import React, { useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { PlatformIcon } from '../../components/PlatformIcon'
import { useLinksStore } from '../../store/linksStore'
import { useProfileStore } from '../../store/profileStore'
import { validateUrl } from '../../services/validation'

export default function EditLink() {
  const t = useTheme()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const link = useLinksStore((s) => s.links.find((l) => l.id === id))
  const updateLink = useLinksStore((s) => s.updateLink)
  const deleteLink = useLinksStore((s) => s.deleteLink)
  const profile = useProfileStore((s) => s.profile)
  const setPinnedLink = useProfileStore((s) => s.setPinnedLink)

  const [label, setLabel] = useState(link?.label ?? '')
  const [url, setUrl] = useState(link?.url ?? '')
  const [error, setError] = useState<string | undefined>(undefined)

  if (!link) {
    return (
      <View style={{ flex: 1, backgroundColor: t.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: 'Poppins_500Medium', color: t.textSecondary }}>Link not found</Text>
      </View>
    )
  }

  const isPinned = profile?.pinnedLinkId === link.id

  const onSave = () => {
    if (!label.trim()) return
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    updateLink(link.id, { label: label.trim(), url: url.trim() })
    router.back()
  }

  const onDelete = () => {
    if (profile?.pinnedLinkId === link.id) setPinnedLink(null)
    deleteLink(link.id)
    router.back()
  }

  const onTogglePin = () => {
    if (!profile) return
    setPinnedLink(isPinned ? null : link.id)
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Edit link</Text>
          </View>

          <Card style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
              <PlatformIcon platform={link.platform} size={40} />
              <Text
                style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary, marginLeft: 10 }}
              >
                {link.label}
              </Text>
            </View>
            <TextField label="Label" value={label} onChangeText={setLabel} />
            <TextField
              label="URL"
              value={url}
              autoCapitalize="none"
              onChangeText={(v) => {
                setUrl(v)
                if (error) setError(undefined)
              }}
              error={error}
            />
            <PillButton label="Save" onPress={onSave} disabled={!label.trim()} />
          </Card>

          <Card style={{ marginBottom: 14 }}>
            <Pressable
              onPress={onTogglePin}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
                {isPinned ? 'Unpin from top' : 'Pin to top'}
              </Text>
              <Text style={{ fontSize: 18 }}>{isPinned ? '📌' : '📍'}</Text>
            </Pressable>
          </Card>

          <PillButton label="Delete link" onPress={onDelete} style={{ backgroundColor: t.danger }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
