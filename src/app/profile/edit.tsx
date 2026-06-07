import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { TextField } from '../../components/TextField'
import { ProfileCard } from '../../components/ProfileCard'
import { useProfileStore } from '../../store/profileStore'
import { ThemeName, AvatarShape, ProfileStatus } from '../../types'

const THEMES: { key: ThemeName; label: string }[] = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'glass', label: 'Glass' },
  { key: 'minimal', label: 'Minimal' },
]
const SHAPES: { key: AvatarShape; label: string }[] = [
  { key: 'circle', label: 'Circle' },
  { key: 'square', label: 'Square' },
  { key: 'rounded', label: 'Rounded' },
]
const STATUSES: { key: ProfileStatus; label: string }[] = [
  { key: 'open', label: 'Open to work' },
  { key: 'freelance', label: 'Freelance' },
  { key: 'unavailable', label: 'Not available' },
]
const ACCENTS = ['#C5F24A', '#FF6B6B', '#5C9DFF', '#FFB23E', '#B57BFF', '#34D399']

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void; testID?: string }) {
  const t = useTheme()
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: active ? t.accent : t.border,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{ color: active ? '#1A1A1A' : t.textSecondary, fontFamily: 'Poppins_500Medium', fontSize: 12 }}>
        {label}
      </Text>
    </Pressable>
  )
}

export default function EditProfile() {
  const t = useTheme()
  const router = useRouter()
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const setStatus = useProfileStore((s) => s.setStatus)
  const setTheme = useProfileStore((s) => s.setTheme)
  const setAccentColor = useProfileStore((s) => s.setAccentColor)
  const setAvatarShape = useProfileStore((s) => s.setAvatarShape)

  if (!profile) return null

  const toggleTag = (tag: string) => {
    const has = profile.tags.includes(tag)
    updateProfile({ tags: has ? profile.tags.filter((x) => x !== tag) : [...profile.tags, tag] })
  }

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!perm.granted) return
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    })
    if (!result.canceled && result.assets && result.assets[0]) {
      updateProfile({ avatar: result.assets[0].uri })
    }
  }

  const sectionTitle = (s: string) => (
    <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8, marginTop: 4 }}>
      {s}
    </Text>
  )

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>Edit profile</Text>
          </View>

          {/* live preview */}
          <View style={{ marginBottom: 16 }}>
            <ProfileCard profile={profile} />
          </View>

          <Card>
            <Pressable onPress={pickAvatar} style={{ marginBottom: 8 }}>
              <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.accent }}>
                Change avatar
              </Text>
            </Pressable>
            <TextField label="Name" value={profile.name} onChangeText={(v) => updateProfile({ name: v })} />
            <TextField
              label="Bio"
              value={profile.bio}
              multiline
              onChangeText={(v) => updateProfile({ bio: v })}
            />

            {sectionTitle('Status')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {STATUSES.map((s) => (
                <Chip key={s.key} label={s.label} active={profile.status === s.key} onPress={() => setStatus(s.key)} />
              ))}
            </View>

            {sectionTitle('Skills')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['design', 'dev', 'marketing', 'product', 'photography', 'writing'].map((tag) => (
                <Chip key={tag} label={tag} active={profile.tags.includes(tag)} onPress={() => toggleTag(tag)} />
              ))}
            </View>

            {sectionTitle('Theme')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {THEMES.map((th) => (
                <Chip key={th.key} label={th.label} active={profile.theme === th.key} onPress={() => setTheme(th.key)} />
              ))}
            </View>

            {sectionTitle('Accent color')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
              {ACCENTS.map((c) => (
                <Pressable
                  key={c}
                  testID={`accent-${c}`}
                  onPress={() => setAccentColor(c)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: c,
                    marginRight: 10,
                    marginBottom: 8,
                    borderWidth: profile.accentColor === c ? 3 : 0,
                    borderColor: t.textPrimary,
                  }}
                />
              ))}
            </View>

            {sectionTitle('Avatar shape')}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {SHAPES.map((sh) => (
                <Chip
                  key={sh.key}
                  label={sh.label}
                  active={profile.avatarShape === sh.key}
                  onPress={() => setAvatarShape(sh.key)}
                />
              ))}
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
