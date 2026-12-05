import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChevronRightIcon, StarIcon } from '@/components/home-icons';
import type { CngStation, StationStatus } from '@/data/stations';

export interface StationCardProps {
  station: CngStation;
  onPress?: (station: CngStation) => void;
}

const STATUS_BADGE_STYLES: Record<StationStatus, { bg: string; text: string }> = {
  Available: { bg: '#E6F7ED', text: '#166534' },
  'Low Queue': { bg: '#FFEDD5', text: '#C2410C' },
  'Moderate Queue': { bg: '#FEF3C7', text: '#92400E' },
  'Out of Stock': { bg: '#FEE2E2', text: '#991B1B' },
  Closed: { bg: '#FEE2E2', text: '#991B1B' },
};

export function StationCard({ station, onPress }: StationCardProps) {
  const badgeStyle = STATUS_BADGE_STYLES[station.status];

  return (
    <Pressable
      onPress={() => onPress?.(station)}
      accessibilityRole="button"
      accessibilityLabel={`${station.name}, ${station.distanceKm} km, ${station.status}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Image source={station.image} style={styles.thumbnail} contentFit="cover" />

      <View style={styles.details}>
        <View style={styles.headerRow}>
          <Text style={styles.nameText} numberOfLines={1}>
            {station.name}
          </Text>
          <ChevronRightIcon size={18} color="#64748B" />
        </View>

        <Text style={styles.metaText} numberOfLines={1}>
          {station.distanceKm} km • ₹{station.pricePerKg}/kg
        </Text>

        <View style={styles.footerRow}>
          <View style={styles.ratingRow}>
            <StarIcon size={16} color="#F59E0B" />
            <Text style={styles.ratingText}>{station.rating.toFixed(1)}</Text>
          </View>

          <View style={[styles.statusBadge, { backgroundColor: badgeStyle.bg }]}>
            <Text style={[styles.statusText, { color: badgeStyle.text }]}>{station.status}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 10,
  },
  cardPressed: {
    opacity: 0.78,
  },
  thumbnail: {
    width: 102,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 5,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  nameText: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
