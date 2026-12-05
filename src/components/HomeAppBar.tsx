import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BellIcon, ChevronDownIcon, LocationPinIcon, SearchIcon } from '@/components/home-icons';

export interface HomeAppBarProps {
  city?: string;
  userName?: string;
  greeting?: string;
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  onPressLocation?: () => void;
  onPressNotifications?: () => void;
}

export function HomeAppBar({
  city = 'Nashik',
  userName = 'Pranav',
  greeting = 'Good Morning,',
  searchQuery,
  onChangeSearch,
  onPressLocation,
  onPressNotifications,
}: HomeAppBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 14) + 6 }]}>
      {/* Top location & notification row */}
      <View style={styles.topRow}>
        <Pressable
          onPress={onPressLocation}
          accessibilityRole="button"
          accessibilityLabel={`Selected location ${city}`}
          style={({ pressed }) => [styles.locationButton, pressed && styles.pressed]}>
          <LocationPinIcon size={20} color="#0F172A" />
          <Text style={styles.cityText}>{city}</Text>
          <ChevronDownIcon size={16} color="#0F172A" />
        </Pressable>

        <Pressable
          onPress={onPressNotifications}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}>
          <BellIcon size={22} color="#0F172A" />
        </Pressable>
      </View>

      {/* Greeting section */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>{greeting}</Text>
        <Text style={styles.userNameText}>{userName} 👋</Text>
        <Text style={styles.subtitleText}>Find nearby CNG stations</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <SearchIcon size={20} color="#1E293B" />
          <TextInput
            value={searchQuery}
            onChangeText={onChangeSearch}
            placeholder="Search CNG stations..."
            placeholderTextColor="#475569"
            style={styles.searchInput}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 14,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  cityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  bellButton: {
    padding: 6,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.65,
  },
  greetingSection: {
    marginTop: 14,
  },
  greetingText: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '500',
    color: '#1E293B',
  },
  userNameText: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 1,
  },
  subtitleText: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '400',
    color: '#334155',
    marginTop: 4,
  },
  searchWrapper: {
    marginTop: 16,
  },
  searchBar: {
    height: 52,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 15.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
});
