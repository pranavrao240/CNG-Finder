import { NavigationBar } from 'expo-navigation-bar';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BottomEmeraldWaves,
  PriceComparisonCard,
  SavingsTrendIcon,
} from '@/components/PriceComparisonCard';
import { ArrowLeftIcon } from '@/components/station-icons';
import { MOCK_STATIONS, type CngStation } from '@/data/stations';

export default function PriceComparisonScreen() {
  const insets = useSafeAreaInsets();

  const sortedStations = useMemo(
    () => [...MOCK_STATIONS].sort((a, b) => a.pricePerKg - b.pricePerKg || a.distanceKm - b.distanceKm),
    []
  );

  const minPrice = sortedStations[0]?.pricePerKg ?? 75;
  const maxPrice = sortedStations[sortedStations.length - 1]?.pricePerKg ?? minPrice;
  const maxSavings = Math.max(0, maxPrice - minPrice);

  const handleSelectStation = (station: CngStation) => {
    router.push({ pathname: '/(tabs)/station', params: { stationId: station.id } });
  };

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 16) + 6 }]}>
      <StatusBar style="dark" />
      <NavigationBar style="dark" />

      {/* Top Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
          <ArrowLeftIcon size={22} color="#0F172A" />
        </Pressable>

        <Text style={styles.headerTitle}>Price Comparison</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 20) + 84 },
        ]}>
        {/* Station Price List */}
        <View style={styles.list}>
          {sortedStations.map((station, index) => (
            <PriceComparisonCard
              key={station.id}
              station={station}
              isBestPrice={station.pricePerKg === minPrice && index === 0}
              usePumpGraphic={index < 2}
              onPress={handleSelectStation}
            />
          ))}
        </View>

        {/* SmartFinder Savings Banner */}
        <View style={styles.savingsCard}>
          <SavingsTrendIcon size={36} />
          <Text style={styles.savingsText}>
            Save up to ₹{maxSavings}/kg{'\n'}with SmartFinder!
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Emerald Waves Decoration */}
      <BottomEmeraldWaves />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSpacer: {
    width: 38,
  },
  pressed: {
    opacity: 0.7,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    gap: 20,
  },
  list: {
    gap: 14,
  },
  savingsCard: {
    backgroundColor: '#E6F7ED',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    borderWidth: 1,
    borderColor: '#CBEBD7',
  },
  savingsText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
});
