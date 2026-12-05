# CNG Finder — Home Screen & Component Architecture Guide

This guide explains how the **Home screen** ([`src/app/(tabs)/home.tsx`](src/app/%28tabs%29/home.tsx)) works together with its child components, data models, and navigation layout—written for developers who are **new to TypeScript** and learning **intermediate React Native / Expo Router** patterns.

---

## 1. Quick Start

```powershell
# Install dependencies
npm install

# Run TypeScript type checking (catches type errors without building)
npx tsc --noEmit

# Start the Expo dev server
npm start
```

---

## 2. How the Home Screen Works (Big Picture)

In React / React Native, screens act as **coordinators** that hold shared state and pass data + callbacks down to focused UI components.

```
src/app/(tabs)/_layout.tsx          <- Tabs navigator + custom BottomNavBar
 └── src/app/(tabs)/home.tsx        <- Holds `searchQuery` state & filters stations
      ├── HomeAppBar                <- Displays city, greeting, & controlled search input
      └── mapSection (View)
           ├── MapContainer         <- Empty Google Maps slot + floating GPS button
           └── StationBottomSlider  <- Draggable bottom sheet with FlatList
                └── StationCard     <- Renders each CngStation item
```

### Data & Event Flow

1. **Source of truth**: [`src/data/stations.ts`](src/data/stations.ts) defines the TypeScript shape `CngStation` and provides `MOCK_STATIONS`.
2. **State lives in `home.tsx`**: `const [searchQuery, setSearchQuery] = useState('')`.
3. **Top-down data, bottom-up events**:
   - `HomeAppBar` receives `searchQuery` and calls `onChangeSearch(text)` whenever the user types.
   - `home.tsx` derives `filteredStations` using `useMemo` whenever `searchQuery` changes.
   - `StationBottomSlider` receives `filteredStations` and renders a `FlatList` of `StationCard` items.
   - When a user taps a card, `StationCard` calls `onPress(station)`, bubbling the selected `CngStation` back up to `home.tsx`.

---

## 3. TypeScript Concepts Used in This Codebase

If you are coming from JavaScript, these are the core TypeScript patterns used across `home.tsx` and `src/components/`:

### A. `interface` and `type` (Defining Data Shapes)
In [`src/data/stations.ts`](src/data/stations.ts):
```ts
export type StationStatus = 'Available' | 'Moderate Queue' | 'Closed';

export interface CngStation {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  pricePerKg: number;
  rating: number;
  status: StationStatus;
  image: number;
}
```
- **Union Type (`StationStatus`)**: Restricts `status` to only those 3 exact strings. A typo like `'available'` (lowercase) is caught immediately by TypeScript.
- **`image: number`**: In React Native, `require('@/assets/images/cng-station.jpg')` returns a numeric asset ID at compile time, so `number` is the proper type for local `require()` images.

### B. Typed Component Props (`?` Optional Props & Defaults)
In [`src/components/HomeAppBar.tsx`](src/components/HomeAppBar.tsx):
```ts
export interface HomeAppBarProps {
  city?: string;                         // Optional prop (? means may be omitted)
  searchQuery: string;                   // Required prop
  onChangeSearch: (text: string) => void; // Callback taking a string, returning nothing
  onPressLocation?: () => void;          // Optional click handler
}
```
Inside the component signature, optional props get safe fallback defaults:
```ts
export function HomeAppBar({ city = 'Nashik', userName = 'Pranav', ... }: HomeAppBarProps)
```

### C. `Record<Key, Value>` Lookup Maps
In [`src/components/StationCard.tsx`](src/components/StationCard.tsx):
```ts
const STATUS_BADGE_STYLES: Record<StationStatus, { bg: string; text: string }> = {
  Available: { bg: '#E6F7ED', text: '#166534' },
  'Moderate Queue': { bg: '#FEF3C7', text: '#92400E' },
  Closed: { bg: '#FEE2E2', text: '#991B1B' },
};
```
`Record<StationStatus, ...>` guarantees that **every** possible `StationStatus` value has a matching badge color entry. If you add a 4th status later, TypeScript flags `STATUS_BADGE_STYLES` until you define its colors.

### D. `import type` and Path Aliases (`@/`)
- `import type { CngStation } from '@/data/stations';` tells TypeScript this import is only for type checking and can be completely erased from the runtime JavaScript bundle.
- `@/*` maps to `./src/*` (configured in [`tsconfig.json`](tsconfig.json)), avoiding brittle relative paths like `../../components/...`.

### E. Optional Chaining on Callbacks (`?.`)
In [`src/components/StationCard.tsx`](src/components/StationCard.tsx):
```tsx
onPress={() => onPress?.(station)}
```
Because `onPress` is optional (`onPress?: ...`), `onPress?.(station)` safely calls it only if the parent provided a handler.

---

## 4. Component-by-Component Walkthrough

### 1. [`src/app/(tabs)/home.tsx`](src/app/%28tabs%29/home.tsx) — Screen Coordinator
- **Lifting state up**: Holds `searchQuery` with `useState('')` so both `HomeAppBar` (writes the query) and `StationBottomSlider` (reads filtered stations) stay in sync.
- **Derived state with `useMemo`**:
  ```ts
  const filteredStations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MOCK_STATIONS;
    return MOCK_STATIONS.filter(
      (station) =>
        station.name.toLowerCase().includes(query) ||
        station.address.toLowerCase().includes(query)
    );
  }, [searchQuery]);
  ```
  `useMemo` avoids re-filtering the array if the component re-renders for unrelated reasons.
- **Overlay layout**: `HomeAppBar` sits at the top, and `mapSection` (`flex: 1`) holds `MapContainer` underneath `StationBottomSlider` (`position: 'absolute', bottom: 0`). Keeping the slider positioned *above* the map ensures dragging the slider never resizes the map on every animation frame.

---

### 2. [`src/components/HomeAppBar.tsx`](src/components/HomeAppBar.tsx) — Top Header & Search
- Uses `useSafeAreaInsets()` from `react-native-safe-area-context` so the city selector and notification bell never collide with the phone's status bar or notch (`paddingTop: Math.max(insets.top, 14) + 6`).
- Uses a **controlled `TextInput`**: `value={searchQuery}` and `onChangeText={onChangeSearch}`.
- Uses `Pressable`'s render-state styling `style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}` for subtle tap feedback.

---

### 3. [`src/components/MapContainer.tsx`](src/components/MapContainer.tsx) — Empty Google Map Slot
- Uses TypeScript's `ReactNode` type for `children?: ReactNode`, allowing you to drop any JSX (such as `<MapView />` from `react-native-maps`) directly inside `<MapContainer>...</MapContainer>`.
- Renders the floating GPS recenter button (`CrosshairIcon`) positioned via `recenterBottomOffset` (set to `142` on Home so it hovers cleanly above the collapsed `128px` bottom slider).

---

### 4. [`src/components/StationBottomSlider.tsx`](src/components/StationBottomSlider.tsx) — Draggable Bottom Sheet
This is the most interactive component on the Home screen. Here is how the gesture + animation system works:

1. **Refs vs State (`useRef` + `useState`)**:
   - `expanded` (`useState`) controls React UI state (whether `FlatList` scrolling is enabled and whether the `"Nearby CNG Pumps"` header is shown).
   - `animatedHeight`, `currentHeightRef`, and `dragStartHeightRef` (`useRef`) track pixel height during a drag **without** triggering React re-renders 60 times per second.
2. **Smooth Snap Animation (`snapTo`)**:
   - Wrapped in `useCallback` so `PanResponder` always has a stable reference.
   - Uses `Animated.spring(...)` (`useNativeDriver: false`, because `height` is a layout property) to snap cleanly between `COLLAPSED_HEIGHT` (`128`) and `expandedHeight` (55% of window height, clamped between `340` and `480`).
3. **Two `PanResponder` Handlers**:
   - `handlePanResponder` on the top handle bar:
     - `onStartShouldSetPanResponder: () => true` + `onPanResponderTerminationRequest: () => false` guarantees the handle keeps touch control during vertical drags.
     - `onPanResponderGrant` calls `animatedHeight.stopAnimation((value) => ...)` to capture the exact height if the user grabs the sheet mid-spring.
     - In `onPanResponderRelease`, if movement was `< 6px`, it treats the gesture as a **tap** and toggles open/closed; otherwise it uses velocity (`vy`) or the halfway midpoint to snap up or down.
   - `collapsedCardPanResponder` wrapping `FlatList`:
     - Only activates when `!expandedRef.current` and vertical movement (`dy`) exceeds horizontal movement (`dx`).
     - Lets the user swipe up from anywhere on the preview card when collapsed, while still allowing normal taps on `StationCard` and normal scrolling inside `FlatList` once `expanded` is `true`!
4. **Performant List (`FlatList`)**:
   - Uses `keyExtractor={(item) => item.id}`, `ItemSeparatorComponent`, `ListEmptyComponent` (when search finds no matches), and `scrollEnabled={expanded}`.

---

### 5. [`src/components/StationCard.tsx`](src/components/StationCard.tsx) — Pump Row Item
- Receives `station: CngStation` and `onPress?: (station: CngStation) => void`.
- Looks up `{ bg, text }` from `STATUS_BADGE_STYLES[station.status]` to color-code `"Available"`, `"Moderate Queue"`, and `"Closed"`.
- Formats distance and price cleanly (`{station.distanceKm} km • ₹{station.pricePerKg}/kg`) and ratings (`station.rating.toFixed(1)`).

---

### 6. [`src/app/(tabs)/_layout.tsx`](src/app/%28tabs%29/_layout.tsx) & [`src/components/BottomNavBar.tsx`](src/components/BottomNavBar.tsx) — Tab Navigation
- `(tabs)/_layout.tsx` configures Expo Router's `<Tabs>` navigator with a custom `tabBar={(props) => <BottomNavBar {...props} />}` and switches `<StatusBar style="dark" />` / `<NavigationBar style="dark" />` so system icons remain dark against the light Home UI.
- `BottomNavBar` is typed with `BottomTabBarProps` from `'expo-router/tabs'`:
  - `state.routes` lists the tabs (`home`, `map`, `reports`, `profile`).
  - `state.index === index` determines which tab is active (green `#15803D` vs slate `#64748B`).
  - `emitter.emit({ type: 'tabPress', ... })` and `navigateToTab(route.key)` handle tab switching safely.

---

### 7. [`src/components/home-icons.tsx`](src/components/home-icons.tsx) — Vector SVG Icons
- Uses `react-native-svg` (`Svg`, `Path`, `Circle`, `Rect`, `Polyline`) so icons scale crisply on any screen density without blurry PNGs.
- Each icon accepts typed props like `{ size?: number; color?: string; filled?: boolean }`.

---

## 5. Next Steps for Extending Home

### Plugging in Google Maps
Install `react-native-maps` and pass `<MapView>` as children inside [`src/app/(tabs)/home.tsx`](src/app/%28tabs%29/home.tsx):
```tsx
<MapContainer recenterBottomOffset={142}>
  <MapView
    style={StyleSheet.absoluteFill}
    initialRegion={{
      latitude: 19.9975,
      longitude: 73.7898,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    }}
  />
</MapContainer>
```

### Handling Station Selection
In [`src/app/(tabs)/home.tsx`](src/app/%28tabs%29/home.tsx), `handleSelectStation` already receives the typed `CngStation` object—you can use it to animate the map to that station's coordinates or navigate to a station details route with `router.push(...)`.
#   C N G - F i n d e r  
 