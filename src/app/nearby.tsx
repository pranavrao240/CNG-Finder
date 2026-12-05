import { NavigationBar } from 'expo-navigation-bar';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilterSlidersIcon } from '@/components/home-icons';
import { NearbyStationCard } from '@/components/NearbyStationCard';
import { MOCK_STATIONS, type CngStation } from '@/data/stations';

type FilterChip = 'All' | 'Available' | 'Low Queue' | 'Best Rated';
type SortOption = 'distance' | 'price' | 'rating';

const FILTER_CHIPS: FilterChip[] = ['All', 'Available', 'Low Queue', 'Best Rated'];

const SORT_LABELS: Record<SortOption, string> = {
  distance: 'Nearest',
  price: 'Lowest Price',
  rating: 'Top Rated',
};

export default function NearbyStationsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] = useState<FilterChip>('All');
  const [sortBy, setSortBy] = useState<SortOption>('distance');

  const cycleSort = () => {
    setSortBy((prev) => {
      if (prev === 'distance') return 'price';
      if (prev === 'price') return 'rating';
      return 'distance';
    });
  };

  const visibleStations = useMemo(() => {
    const filtered = MOCK_STATIONS.filter((station) => {
      if (selectedFilter === 'Available') return station.status === 'Available';
      if (selectedFilter === 'Low Queue') return station.status === 'Low Queue';
      if (selectedFilter === 'Best Rated') return station.rating >= 4.4;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price') return a.pricePerKg - b.pricePerKg;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.distanceKm - b.distanceKm;
    });
  }, [selectedFilter, sortBy]);

  const handlePressStation = (station: CngStation) => {
    router.push({ pathname: '/(tabs)/station', params: { stationId: station.id } });
  };

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 16) + 6 }]}>
      <StatusBar style="dark" />
      <NavigationBar style="dark" />

      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nearby Stations</Text>

        <Pressable
          onPress={cycleSort}
          accessibilityRole="button"
          accessibilityLabel={`Sort stations, currently ${SORT_LABELS[sortBy]}`}
          style={({ pressed }) => [styles.filterIconButton, pressed && styles.pressed]}>
          {sortBy !== 'distance' && (
            <Text style={styles.sortBadgeText}>{SORT_LABELS[sortBy]}</Text>
          )}
          <FilterSlidersIcon size={22} color="#0F172A" />
        </Pressable>
      </View>

      {/* Horizontal Filter Chips */}
      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}>
          {FILTER_CHIPS.map((chip) => {
            const isActive = selectedFilter === chip;
            return (
              <Pressable
                key={chip}
                onPress={() => setSelectedFilter(chip)}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                style={({ pressed }) => [
                  styles.chip,
                  isActive ? styles.chipActive : styles.chipInactive,
                  pressed && styles.pressed,
                ]}>
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{chip}</Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={() => router.push('/price-comparison')}
            accessibilityRole="button"
            accessibilityLabel="Compare CNG prices"
            style={({ pressed }) => [styles.chip, styles.compareChip, pressed && styles.pressed]}>
            <Text style={styles.compareChipText}>Compare Prices</Text>
          </Pressable>
        </ScrollView>
      </View>

      {/* Station Cards List */}
      <FlatList
        data={visibleStations}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom, 20) + 12 },
        ]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No stations match this filter.</Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <NearbyStationCard
            station={item}
            featured={index === 0 && selectedFilter === 'All' && sortBy === 'distance'}
            onPress={handlePressStation}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  filterIconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 6,
  },
  sortBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#04783A',
    backgroundColor: '#E6F7ED',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.72,
  },
  chipsWrapper: {
    paddingBottom: 14,
  },
  chipsContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  chip: {
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: '#04783A',
  },
  chipInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  compareChip: {
    backgroundColor: '#E6F7ED',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  compareChipText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#04783A',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  separator: {
    height: 14,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
  },
});
