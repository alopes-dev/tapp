import React, { useState } from 'react'
import { ScrollView, View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { TextField } from '../../components/TextField'
import { TagChip } from '../../components/TagChip'
import { PillButton } from '../../components/PillButton'
import { useProfileStore } from '../../store/profileStore'
import { validateUsername } from '../../services/validation'
import { discoverySeed } from '../../services/discoverySeed'
import { DEFAULT_ACCENT } from '../../theme/tokens'
import { newId } from '../../lib/id'
import { ProfileStatus } from '../../types'

const SUGGESTED_TAGS = ['design', 'dev', 'marketing', 'product', 'photography', 'writing']
const STATUSES: { key: ProfileStatus; label: string }[] = [
  { key: 'open', label: 'Open to work' },
  { key: 'freelance', label: 'Freelance' },
  { key: 'unavailable', label: 'Not available' },
]
const takenUsernames = discoverySeed.map((w) => w.profile.username)

export default function Setup() {
  const t = useTheme()
  const router = useRouter()
  const setProfile = useProfileStore((s) => s.setProfile)

  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [bio, setBio] = useState('')
  const [status, setStatus] = useState<ProfileStatus>('open')
  const [tags, setTags] = useState<string[]>([])
  const [usernameError, setUsernameError] = useState<string | undefined>(undefined)

  const toggleTag = (tag: string) =>
    setTags((cur) => (cur.includes(tag) ? cur.filter((x) => x !== tag) : [...cur, tag]))

  const onCreate = () => {
    if (!name.trim()) return
    const u = validateUsername(username, takenUsernames)
    if (!u.valid) {
      setUsernameError(u.error)
      return
    }
    setUsernameError(undefined)
    setProfile({
      id: newId('usr'),
      name: name.trim(),
      username: username.trim(),
      bio: bio.trim(),
      avatar: '',
      tags,
      status,
      theme: 'light',
      accentColor: DEFAULT_ACCENT,
      avatarShape: 'circle',
      pinnedLinkId: null,
      createdAt: new Date().toISOString(),
    })
    router.replace('/(tabs)' as any)
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text
            style={{ fontFamily: 'Poppins_800ExtraBold', fontSize: 24, color: t.textPrimary, marginBottom: 4 }}
          >
            Set up your wallet
          </Text>
          <Text
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 13, color: t.textSecondary, marginBottom: 20 }}
          >
            This is how people will see you.
          </Text>

          <TextField label="Name" placeholder="Your name" value={name} onChangeText={setName} />
          <TextField
            label="Username"
            placeholder="username"
            autoCapitalize="none"
            value={username}
            onChangeText={(v) => {
              setUsername(v)
              if (usernameError) setUsernameError(undefined)
            }}
            error={usernameError}
          />
          <TextField
            label="Bio"
            placeholder="What do you do?"
            value={bio}
            onChangeText={setBio}
            multiline
          />

          <Text
            style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8 }}
          >
            Status
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
            {STATUSES.map((s) => (
              <TagChip
                key={s.key}
                label={s.label}
                selected={status === s.key}
                onPress={() => setStatus(s.key)}
              />
            ))}
          </View>

          <Text
            style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 8 }}
          >
            Skills
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 }}>
            {SUGGESTED_TAGS.map((tag) => (
              <TagChip key={tag} label={tag} selected={tags.includes(tag)} onPress={toggleTag} />
            ))}
          </View>

          <PillButton label="Create my wallet" onPress={onCreate} disabled={!name.trim()} />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
