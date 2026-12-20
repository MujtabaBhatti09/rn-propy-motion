/**
 * rn-propy-motion cannot work without react-native-reanimated.
 * Fail early with an actionable message instead of an obscure
 * "undefined is not a function" deep inside a worklet.
 */
export function ensureReanimated(): void {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('react-native-reanimated');
  } catch {
    throw new Error(
      '[rn-propy-motion] react-native-reanimated is required but not installed.\n' +
        'Install it with:  npm i react-native-reanimated\n' +
        'then add "react-native-reanimated/plugin" as the LAST babel plugin and rebuild the app.\n' +
        'Docs: https://docs.swmansion.com/react-native-reanimated/'
    );
  }
}
