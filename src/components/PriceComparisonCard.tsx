import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import type { CngStation } from '@/data/stations';

export function PumpMiniIcon() {
  return (
    <View style={styles.pumpTile}>
      <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
        <Rect x="10" y="7" width="18" height="29" rx="3" fill="#0F7B3F" />
        <Rect x="13" y="11" width="12" height="7" rx="1.5" fill="#A7F3D0" />
        <Rect x="8" y="34" width="22" height="3.5" rx="1.2" fill="#065F2E" />
        <Path
          d="M28 16h2.2c1.6 0 2.8 1.2 2.8 2.8v10.4c0 1.5-1.1 2.6-2.5 2.6s-2.5-1.1-2.5-2.6V24"
          stroke="#0F7B3F"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <Path
          d="M29.5 11l4 3.5-1.2 3"
          stroke="#0F7B3F"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function SavingsTrendIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Rect x="5" y="21" width="5" height="9" rx="1.5" fill="#4ADE80" />
      <Rect x="14" y="16" width="5" height="14" rx="1.5" fill="#22C55E" />
      <Rect x="23" y="11" width="5" height="19" rx="1.5" fill="#16A34A" />
      <Path
        d="M5 16l8-6 6 3 9-7"
        stroke="#15803D"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M23.5 5.5H28.5V10.5"
        stroke="#15803D"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BottomEmeraldWaves() {
  return (
    <View style={styles.wavesContainer} pointerEvents="none">
      <Svg width="100%" height={76} viewBox="0 0 400 76" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="waveGradLight" x1="0" y1="0" x2="400" y2="76" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#D1FAE5" stopOpacity={0.7} />
            <Stop offset="100%" stopColor="#6EE7B7" stopOpacity={0.7} />
          </LinearGradient>
          <LinearGradient id="waveGradBold" x1="160" y1="12" x2="400" y2="76" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#4ADE80" />
            <Stop offset="100%" stopColor="#059669" />
          </LinearGradient>
        </Defs>
        <Path
          d="M0 44 C 90 10, 180 65, 290 36 C 340 24, 375 30, 400 42 L 400 76 L 0 76 Z"
          fill="url(#waveGradLight)"
        />
        <Path
          d="M110 76 C 190 52, 265 18, 345 14 C 370 12, 388 18, 400 28 L 400 76 Z"
          fill="url(#waveGradBold)"
        />
      </Svg>
    </View>
  );
}

export interface PriceComparisonCardProps {
  station: CngStation;
  isBestPrice?: boolean;
  usePumpGraphic?: boolean;
  onPress?: (station: CngStation) => void;
}

export function PriceComparisonCard({
  station,
  isBestPrice = false,
  usePumpGraphic = false,
  onPress,
}: PriceComparisonCardProps) {
  return (
    <Pressable
      onPress={() => onPress?.(station)}
      accessibilityRole="button"
      accessibilityLabel={`${station.name}, ₹${station.pricePerKg} per kg`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {usePumpGraphic ? (
        <PumpMiniIcon />
      ) : (
        <Image source={station.image} style={styles.stationThumb} contentFit="cover" />
      )}

      <View style={styles.details}>
        <Text style={styles.stationName} numberOfLines={1}>
          {station.name}
        </Text>
        <Text style={styles.priceRow}>
          <Text style={styles.priceValue}>₹{station.pricePerKg}</Text>
          <Text style={styles.priceUnit}> /kg</Text>
        </Text>
      </View>

      {isBestPrice && (
        <View style={styles.bestBadge}>
          <Text style={styles.bestBadgeText}>Best Price</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 14,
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
  pumpTile: {
    width: 68,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stationThumb: {
    width: 68,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
  },
  details: {
    flex: 1,
    gap: 4,
  },
  stationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  priceRow: {
    color: '#0F172A',
  },
  priceValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
  },
  priceUnit: {
    fontSize: 15,
    fontWeight: '500',
    color: '#334155',
  },
  bestBadge: {
    backgroundColor: '#C6F2D6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  bestBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#166534',
  },
  wavesContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
