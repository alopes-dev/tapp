// Learn more: https://docs.expo.dev/guides/customizing-metro/
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Keep co-located *.test.tsx / *.spec.tsx files out of the app bundle.
// Expo Router globs every .tsx under src/app as a route; without this, test
// files would be bundled (and pull in @testing-library/react-native). Jest is
// unaffected — it does not use Metro.
config.resolver.blockList = [/.*\.test\.[jt]sx?$/, /.*\.spec\.[jt]sx?$/];

module.exports = config;
