---
name: rn-propy-motion
description: Declarative Reanimated animations for React Native with MotionView (initial/animate/transition, timing or spring), animated gradient and blur backgrounds, and SwipeableBox swipe cards. Use when a React Native project depends on rn-propy-motion or needs simple enter/toggle/swipe animations with rn-propy-wind props.
---

# rn-propy-motion: agent guide

## Requirements

Install `react-native-reanimated` and `react-native-gesture-handler`. Add the Reanimated babel plugin (in Reanimated 4, `react-native-worklets/plugin`) as the **last** plugin. Wrap the root in `GestureHandlerRootView`, then do a native rebuild. Gradient needs `react-native-linear-gradient`; blur needs `@react-native-community/blur`.

## MotionView

```tsx
<MotionView initial={{ opacity: 0, translateY: 20 }} animate={{ opacity: 1, translateY: 0 }}
  transition={{ type: 'spring', damping: 14, stiffness: 120 }} bg="white" rounded="xl" p="4" shadow="md" />
<MotionView animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 250 }} />          // toggle
<MotionView gradientColors={['orange.400', 'pink.500']} useAngle angle={135} rounded="2xl" p="6" />
<MotionView blurType="light" blurAmount={20} rounded="xl" overflow="hidden" />
```

- **Values:** `opacity`, `scale`, `translateX`, `translateY` and `rotate` (degrees).
- **`transition`:** `type` is `'timing'` (default, `duration` in **ms**, default 500, plus `easing`) or `'spring'` (`damping` 12, `stiffness` 100).
- Changing `animate` re-animates from the current value.
- Every rn-propy-wind prop works on MotionView. Spacing tokens are strings: `p="4"`.
- `exit` is reserved and does nothing yet. For exit animations, animate to the hidden state, then unmount in a timeout.

## SwipeableBox

```tsx
<SwipeableBox onSwipeLeft={no} onSwipeRight={yes} swipeThreshold={120} style={{ width: 300, height: 400 }}>…</SwipeableBox>
```

It takes only `style`, not utility props.
