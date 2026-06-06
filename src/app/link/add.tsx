import React, { useMemo, useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTheme } from '../../theme/ThemeProvider'
import { Card } from '../../components/Card'
import { PlatformIcon } from '../../components/PlatformIcon'
import { TextField } from '../../components/TextField'
import { PillButton } from '../../components/PillButton'
import { platforms, getPlatform, buildPlatformUrl } from '../../theme/platforms'
import { useLinksStore } from '../../store/linksStore'
import { validateUrl } from '../../services/validation'
import { LinkCategory } from '../../types'

const POPULAR = ['instagram', 'twitter', 'linkedin', 'github']
const CATEGORY_ORDER: LinkCategory[] = ['social', 'portfolio', 'contact']
const CATEGORY_TITLE: Record<LinkCategory, string> = {
  social: 'Social',
  portfolio: 'Portfolio',
  contact: 'Contact',
  custom: 'Custom',
}

export default function AddLink() {
  const t = useTheme()
  const router = useRouter()
  const addLink = useLinksStore((s) => s.addLink)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | undefined>(undefined)

  const byCategory = useMemo(() => {
    const q = query.trim().toLowerCase()
    const groups: Record<string, string[]> = {}
    for (const key of Object.keys(platforms)) {
      const def = platforms[key]
      if (q && !def.label.toLowerCase().includes(q) && !key.includes(q)) continue
      groups[def.category] = groups[def.category] ?? []
      groups[def.category].push(key)
    }
    return groups
  }, [query])

  const onAdd = () => {
    if (!selected) return
    const v = value.trim()
    if (!v) {
      setError('Enter your handle or URL')
      return
    }
    const url = buildPlatformUrl(selected, v)
    const check = validateUrl(url)
    if (!check.valid) {
      setError(check.error)
      return
    }
    const def = getPlatform(selected)
    addLink({
      category: def.category,
      platform: selected,
      label: def.label,
      url,
      icon: selected,
      section: null,
    })
    router.back()
  }

  return (
    <View style={{ flex: 1, backgroundColor: t.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <Pressable onPress={() => router.back()} style={{ marginRight: 10 }}>
              <Text style={{ fontSize: 22, color: t.textPrimary }}>‹</Text>
            </Pressable>
            <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary }}>
              Add new social link
            </Text>
          </View>

          <Card style={{ marginBottom: 14 }}>
            <TextField
              label="Search"
              placeholder="Search links"
              value={query}
              autoCapitalize="none"
              onChangeText={setQuery}
            />
          </Card>

          {/* most popular */}
          <Card style={{ marginBottom: 14 }}>
            <Text
              style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: t.textPrimary, marginBottom: 10 }}
            >
              Most Popular
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {POPULAR.map((key) => (
                <Pressable key={key} onPress={() => setSelected(key)} style={{ alignItems: 'center' }}>
                  <PlatformIcon platform={key} size={48} />
                  <Text
                    style={{
                      fontFamily: 'Poppins_500Medium',
                      fontSize: 10,
                      color: t.textSecondary,
                      marginTop: 4,
                    }}
                  >
                    {getPlatform(key).label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Card>

          {/* selected platform input */}
          {selected ? (
            <Card style={{ marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <PlatformIcon platform={selected} size={40} />
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 14,
                    color: t.textPrimary,
                    marginLeft: 10,
                  }}
                >
                  {getPlatform(selected).label}
                </Text>
              </View>
              <TextField
                label="Handle or URL"
                placeholder="your handle or URL"
                autoCapitalize="none"
                value={value}
                onChangeText={(v) => {
                  setValue(v)
                  if (error) setError(undefined)
                }}
                error={error}
              />
              <PillButton label="Add link" onPress={onAdd} />
            </Card>
          ) : null}

          {/* category browse */}
          {CATEGORY_ORDER.map((cat) =>
            byCategory[cat] && byCategory[cat].length > 0 ? (
              <Card key={cat} style={{ marginBottom: 14 }}>
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 13,
                    color: t.textPrimary,
                    marginBottom: 10,
                  }}
                >
                  {CATEGORY_TITLE[cat]}
                </Text>
                {byCategory[cat].map((key) => (
                  <Pressable
                    key={key}
                    onPress={() => setSelected(key)}
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                  >
                    <PlatformIcon platform={key} size={34} />
                    <Text
                      style={{
                        fontFamily: 'Poppins_500Medium',
                        fontSize: 14,
                        color: t.textPrimary,
                        marginLeft: 12,
                      }}
                    >
                      {getPlatform(key).label}
                    </Text>
                  </Pressable>
                ))}
              </Card>
            ) : null
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
