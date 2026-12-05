import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MapContainer } from '@/components/MapContainer';
import { SavingsTrendIcon } from '@/components/PriceComparisonCard';

export default function MapScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <MapContainer>
        <View style={styles.placeholderOverlay}>
          <Text style={styles.placeholderText}>Google Map View</Text>
        </View>
      </MapContainer>

      {/* Floating Compare Prices Pill */}
      <Pressable
        onPress={() => router.push('/price-comparison')}
        accessibilityRole="button"
        accessibilityLabel="Compare CNG prices"
        style={({ pressed }) => [
          styles.compareButton,
          { top: Math.max(insets.top, 16) + 10 },
          pressed && styles.pressed,
        ]}>
        <SavingsTrendIcon size={20} />
        <Text style={styles.compareText}>Compare Prices</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#EDF2F7',
  },
  placeholderOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
  },
  compareButton: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },
  compareText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  pressed: {
    opacity: 0.8,
  },
});
