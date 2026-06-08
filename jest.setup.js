/* global jest */
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
)

// Reanimated's official jest mock (animations are no-ops under test).
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'))

// expo-image renders as a native view; map it to RN Image for jest.
jest.mock('expo-image', () => {
  const { Image } = require('react-native')
  return { Image }
})

// expo-linear-gradient → a plain View under test.
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native')
  return { LinearGradient: View }
})
