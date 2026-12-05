import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChevronRightIcon, StarIcon } from '@/components/home-icons';
import type { CngStation, StationStatus } from '@/data/stations';

export interface NearbyStationCardProps {
  station: CngStation;
  featured?: boolean;
  onPress?: (station: CngStation) => void;
}

const STATUS_DOT_THEME: Record<StationStatus, { bg: string; dot: string; text: string }> = {
  Available: { bg: '#E6F7ED', dot: '#16A34A', text: '#166534' },
  'Low Queue': { bg: '#FFEDD5', dot: '#EA580C', text: '#C2410C' },
  'Moderate Queue': { bg: '#FEF3C7', dot: '#D97706', text: '#92400E' },
  'Out of Stock': { bg: '#FEE2E2', dot: '#EF4444', text: '#B91C1C' },
  Closed: { bg: '#FEE2E2', dot: '#EF4444', text: '#B91C1C' },
};

export function NearbyStationCard({
  station,
  featured = false,
  onPress,
}: NearbyStationCardProps) {
  const statusTheme = STATUS_DOT_THEME[station.status];

  return (
    <Pressable
      onPress={() => onPress?.(station)}
      accessibilityRole="button"
      accessibilityLabel={`${station.name}, ${station.distanceKm} km, ${station.status}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Image source={station.image} style={styles.thumbnail} contentFit="cover" />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {station.name}
        </Text>

        <View style={styles.metaRow}>
          <Text
            style={[styles.metaText, featured && styles.metaTextFeatured]}
            numberOfLines={1}>
            {station.distanceKm} km • ₹{station.pricePerKg}/kg
          </Text>
          <ChevronRightIcon size={18} color="#64748B" />
        </View>

        {featured ? (
          <View style={styles.featuredBottom}>
            <View style={[styles.statusBadge, { backgroundColor: statusTheme.bg }]}>
              <View style={[styles.statusDot, { backgroundColor: statusTheme.dot }]} />
              <Text style={[styles.statusText, { color: statusTheme.text }]}>{station.status}</Text>
            </View>

            <View style={styles.ratingRow}>
              <StarIcon size={15} color="#F59E0B" />
              <Text style={styles.ratingText}>{station.rating.toFixed(1)}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.inlineBottom}>
            <View style={[styles.statusBadge, { backgroundColor: statusTheme.bg }]}>
              <View style={[styles.statusDot, { backgroundColor: statusTheme.dot }]} />
              <Text style={[styles.statusText, { color: statusTheme.text }]}>{station.status}</Text>
            </View>

            <View style={styles.ratingRow}>
              <StarIcon size={15} color="#94A3B8" />
              <Text style={styles.ratingText}>{station.rating.toFixed(1)}</Text>
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    gap: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.84,
  },
  thumbnail: {
    width: 106,
    height: 92,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 5,
  },
  title: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  metaText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  metaTextFeatured: {
    fontWeight: '600',
    color: '#2563EB',
  },
  featuredBottom: {
    marginTop: 2,
    alignItems: 'flex-start',
    gap: 6,
  },
  inlineBottom: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
  },
});
