# rn-propy-motion

Animation components for React Native, styled with [`rn-propy-wind`](../rn-propy-wind) utility props.

- **`MotionView`**: declarative `initial` → `animate` transitions (opacity, scale, translate, rotate), with optional animated **gradient** or **blur** backgrounds.
- **`SwipeableBox`**: a draggable box that fires `onSwipeLeft` / `onSwipeRight` past a threshold.

> ⚠️ **This package requires `react-native-reanimated`.** If it isn't installed, importing the package throws an error with install instructions. That's why it is separate from `rn-propy-wind`, which stays Reanimated-free.

---

## Installation

```sh
npm i rn-propy-motion rn-propy-wind react-native-reanimated react-native-gesture-handler
# optional, only if you use gradientColors / blurType:
npm i react-native-linear-gradient @react-native-community/blur
```

| Dependency | Required | Used for |
|---|---|---|
| `react-native-reanimated` ≥ 3 | **yes** | all animation |
| `rn-propy-wind` ≥ 0.2 | **yes** | style props (`bg`, `p`, `rounded`, …) |
| `react-native-gesture-handler` ≥ 2 | for `SwipeableBox` | pan gesture |
| `react-native-linear-gradient` | optional | `MotionView gradientColors` |
| `@react-native-community/blur` | optional | `MotionView blurType` |

### Setup
1. **Babel**: add the Reanimated plugin as the **last** plugin:
   ```js
   // babel.config.js
   module.exports = {
     presets: ['module:@react-native/babel-preset'],
     plugins: ['react-native-reanimated/plugin'], // Reanimated 4: 'react-native-worklets/plugin'
   };
   ```
2. **Root**: wrap the app in `GestureHandlerRootView` (needed for `SwipeableBox`):
   ```tsx
   import { GestureHandlerRootView } from 'react-native-gesture-handler';
   export default () => <GestureHandlerRootView style={{ flex: 1 }}><App /></GestureHandlerRootView>;
   ```
3. **Rebuild natively** (`cd ios && pod install`, then rebuild Android). A JS reload is not enough.

---

## MotionView

```tsx
import { MotionView } from 'rn-propy-motion';
import { Text } from 'rn-propy-wind';

<MotionView
  initial={{ opacity: 0, translateY: 20 }}
  animate={{ opacity: 1, translateY: 0 }}
  transition={{ type: 'spring', damping: 14, stiffness: 120 }}
  bg="white" rounded="xl" p="4" shadow="md"
>
  <Text bold>Fades and slides in on mount</Text>
</MotionView>
```

Changing `animate` re-animates from the current value, which makes toggles easy:
```tsx
const [open, setOpen] = useState(false);
<MotionView animate={{ rotate: open ? 180 : 0, scale: open ? 1.1 : 1 }} transition={{ duration: 250 }} />
```

### Props
| Prop | Type | Default | Description |
|---|---|---|---|
| `initial` | `AnimationValue` | `{}` | Values on first render |
| `animate` | `AnimationValue` | `{}` | Target values; animates whenever they change |
| `transition` | `TransitionConfig` | see below | How to animate |
| `exit` | `AnimationValue` | — | Reserved for future unmount animation (not yet used) |
| `gradientColors` | `[string, string, ...string[]]` | — | Renders an animated `LinearGradient`. Accepts tokens (`"blue.500"`) |
| `gradientStart` / `gradientEnd` | `{x,y}` | `{0,0}` / `{1,0}` | Gradient direction |
| `useAngle`, `angle`, `angleCenter` | | | Angle-based gradient instead of start/end |
| `blurType` | `BlurType` | — | Renders an animated `BlurView` (`light`, `dark`, `xlight`, `regular`, `prominent`, iOS materials…) |
| `blurAmount` | `number` | `10` | Blur strength |
| `style` | `StyleProp<ViewStyle>` | — | Extra style, merged last |
| `viewProps` | `ViewProps` | — | Passed to the plain `Animated.View` variant |
| `...StyleProps` | | | Every `rn-propy-wind` prop: `bg`, `p`, `m`, `w`, `h`, `rounded`, `shadow`, `flexRow`, … |

**`AnimationValue`**: `{ opacity?, scale?, translateX?, translateY?, rotate? }` (`rotate` is in degrees).

**`TransitionConfig`**:
| Key | Default | |
|---|---|---|
| `type` | `'timing'` | `'timing'` or `'spring'` |
| `duration` | `500` | ms (timing) |
| `easing` | `Easing.out(Easing.exp)` | Reanimated easing (timing) |
| `damping` | `12` | spring |
| `stiffness` | `100` | spring |

### Recipes
```tsx
// Staggered list
{items.map((it, i) => (
  <MotionView key={it.id} initial={{ opacity: 0, translateX: -20 }} animate={{ opacity: 1, translateX: 0 }}
    transition={{ duration: 300 + i * 80 }}>…</MotionView>
))}

// Animated gradient banner
<MotionView gradientColors={['orange.400', 'pink.500']} useAngle angle={135}
  initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} rounded="2xl" p="6" />

// Frosted glass card
<MotionView blurType="light" blurAmount={20} initial={{ opacity: 0 }} animate={{ opacity: 1 }} rounded="xl" overflow="hidden" />
```

---

## SwipeableBox

```tsx
import { SwipeableBox } from 'rn-propy-motion';

<SwipeableBox
  swipeThreshold={120}
  onSwipeLeft={() => removeItem(id)}
  onSwipeRight={() => archive(id)}
  style={{ backgroundColor: '#4f46e5', borderRadius: 16, padding: 16 }}
>
  <Text color="white" bold>Swipe me</Text>
</SwipeableBox>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | Content |
| `onSwipeLeft` | `() => void` | — | Fired when dragged left past the threshold |
| `onSwipeRight` | `() => void` | — | Fired when dragged right past the threshold |
| `swipeThreshold` | `number` | `120` | Horizontal px needed to trigger |
| `style` | `ViewStyle` | — | Container style (StyleProps are **not** supported here) |

A light drag springs back. After a swipe fires, the box resets, so remove the item from your list in the callback if it should disappear.

---

## Troubleshooting
| Symptom | Fix |
|---|---|
| `[rn-propy-motion] react-native-reanimated is required…` | Install Reanimated, add the Babel plugin, rebuild |
| `gradientColors needs react-native-linear-gradient` | `npm i react-native-linear-gradient` and rebuild |
| Swipe does nothing | Wrap the app in `GestureHandlerRootView` |
| Animation doesn't run after editing babel config | `npx react-native start --reset-cache` |

## License
MIT © MujtabaBhatti09
