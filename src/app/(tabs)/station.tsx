import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ArrowLeftIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ClockIcon,
  FuelPumpIcon,
  InfoCircleIcon,
  OutlinePinIcon,
  PaperPlaneIcon,
  UsersQueueIcon,
} from '@/components/station-icons';
import { MOCK_STATIONS, type StationStatus } from '@/data/stations';

const STATUS_CARD_THEME: Record<
  StationStatus,
  { bg: string; iconBg: string; text: string }
> = {
  Available: { bg: '#E6F7ED', iconBg: '#048A43', text: '#0F172A' },
  'Low Queue': { bg: '#FFEDD5', iconBg: '#EA580C', text: '#0F172A' },
  'Moderate Queue': { bg: '#FEF3C7', iconBg: '#D97706', text: '#0F172A' },
  'Out of Stock': { bg: '#FEE2E2', iconBg: '#DC2626', text: '#0F172A' },
  Closed: { bg: '#FEE2E2', iconBg: '#DC2626', text: '#0F172A' },
};

export default function StationScreen() {
  const insets = useSafeAreaInsets();
  const { stationId } = useLocalSearchParams<{ stationId?: string }>();
  const [saved, setSaved] = useState(false);

  const station = MOCK_STATIONS.find((item) => item.id === stationId) ?? MOCK_STATIONS[0];
  const statusTheme = STATUS_CARD_THEME[station.status];

  useFocusEffect(
    useCallback(() => {
      StatusBar.setStyle('light');
      return () => {
        StatusBar.setStyle('dark');
      };
    }, [])
  );

  const handleNavigate = () => {
    const query = encodeURIComponent(`${station.name}, ${station.address}`);
    const url = Platform.select({
      ios: `maps:0,0?q=${query}`,
      android: `geo:0,0?q=${query}`,
      default: `https://www.google.com/maps/search/?api=1&query=${query}`,
    });
    if (url) {
      Linking.openURL(url).catch(() => {});
    }
  };

  return (
    <View style={styles.root}>
      {/* Hero CNG Station Photo Banner */}
      <View style={styles.heroContainer}>
        <Image source={station.image} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient
          colors={['rgba(10, 22, 16, 0.52)', 'rgba(10, 22, 16, 0.08)', 'rgba(10, 22, 16, 0.28)']}
          locations={[0, 0.55, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Floating Top Action Buttons */}
        <View style={[styles.topActions, { paddingTop: Math.max(insets.top, 16) + 6 }]}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.circleButton, pressed && styles.buttonPressed]}>
            <ArrowLeftIcon size={20} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() => setSaved((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove bookmark' : 'Bookmark station'}
            style={({ pressed }) => [styles.circleButton, pressed && styles.buttonPressed]}>
            <BookmarkIcon size={19} color="#FFFFFF" filled={saved} />
          </Pressable>
        </View>
      </View>

      {/* Overlapping Rounded Details Sheet */}
      <View style={styles.contentSheet}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 16 },
          ]}>
          {/* Station Name & Distance */}
          <Text style={styles.stationTitle}>{station.name}</Text>

          <View style={styles.distanceRow}>
            <OutlinePinIcon size={15} color="#64748B" />
            <Text style={styles.distanceText}>
              {station.distanceKm} km • {station.driveTimeMin} min
            </Text>
          </View>

          {/* 2x2 Metrics Grid */}
          <View style={styles.metricsGrid}>
            {/* Row 1: Availability & Trust Score */}
            <View style={styles.metricsRow}>
              <Pressable
                onPress={() =>
                  router.push({ pathname: '/report-station', params: { stationId: station.id } })
                }
                accessibilityRole="button"
                accessibilityLabel="Report availability update for this station"
                style={({ pressed }) => [
                  styles.statusCard,
                  { backgroundColor: statusTheme.bg },
                  pressed && styles.cardPressed,
                ]}>
                <CheckCircleIcon size={24} circleColor={statusTheme.iconBg} checkColor="#FFFFFF" />
                <Text style={[styles.statusCardText, { color: statusTheme.text }]}>
                  {station.status}
                </Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  router.push({ pathname: '/trust-score', params: { stationId: station.id } })
                }
                accessibilityRole="button"
                accessibilityLabel="View TrustScore breakdown"
                style={({ pressed }) => [styles.metricCard, pressed && styles.cardPressed]}>
                <Text style={styles.metricValue}>{station.trustScore}%</Text>
                <View style={styles.trustLabelRow}>
                  <Text style={styles.metricSubLabel}>Trust Score</Text>
                  <InfoCircleIcon size={14} color="#94A3B8" />
                </View>
              </Pressable>
            </View>

            {/* Row 2: CNG Price & Queue Time */}
            <View style={styles.metricsRow}>
              <Pressable
                onPress={() => router.push('/price-comparison')}
                accessibilityRole="button"
                accessibilityLabel="Compare CNG prices nearby"
                style={({ pressed }) => [styles.metricCard, pressed && styles.cardPressed]}>
                <FuelPumpIcon size={22} color="#1E293B" />
                <Text style={[styles.metricValue, styles.metricValueSpaced]}>
                  ₹{station.pricePerKg}
                </Text>
                <Text style={styles.metricSubLabel}>/kg</Text>
              </Pressable>

              <View style={styles.metricCard}>
                <UsersQueueIcon size={22} color="#1E293B" />
                <Text style={[styles.metricValue, styles.metricValueSpaced]}>
                  {station.status === 'Closed' || station.status === 'Out of Stock'
                    ? 'N/A'
                    : `~ ${station.queueTimeMin} min`}
                </Text>
                <Text style={styles.metricSubLabel}>Queue</Text>
              </View>
            </View>
          </View>

          {/* Primary Navigate CTA */}
          <Pressable
            onPress={handleNavigate}
            accessibilityRole="button"
            accessibilityLabel={`Navigate to ${station.name}`}
            style={({ pressed }) => [styles.navigateButton, pressed && styles.navigatePressed]}>
            <PaperPlaneIcon size={18} color="#FFFFFF" />
            <Text style={styles.navigateText}>Navigate</Text>
          </Pressable>

          {/* Report Status Update Action */}
          <Pressable
            onPress={() =>
              router.push({ pathname: '/report-station', params: { stationId: station.id } })
            }
            accessibilityRole="button"
            accessibilityLabel={`Report Update for ${station.name}`}
            style={({ pressed }) => [styles.reportUpdateButton, pressed && styles.cardPressed]}>
            <Text style={styles.reportUpdateText}>Report Update</Text>
          </Pressable>

          {/* About This Station */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutHeading}>About this station</Text>

            <View style={styles.aboutRow}>
              <OutlinePinIcon size={16} color="#94A3B8" />
              <Text style={styles.aboutAddressText}>{station.address}</Text>
            </View>

            <View style={styles.aboutRow}>
              <ClockIcon size={16} color="#94A3B8" />
              <Text style={styles.aboutHoursText}>{station.openHours}</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroContainer: {
    height: 288,
    width: '100%',
    backgroundColor: '#0F172A',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.72,
  },
  contentSheet: {
    flex: 1,
    marginTop: -26,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  stationTitle: {
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '800',
    color: '#0F172A',
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  distanceText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#475569',
  },
  metricsGrid: {
    marginTop: 20,
    gap: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statusCard: {
    flex: 1.05,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  statusCardText: {
    fontSize: 16,
    fontWeight: '700',
  },
  metricCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  cardPressed: {
    opacity: 0.8,
  },
  metricValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
  },
  metricValueSpaced: {
    marginTop: 8,
  },
  metricSubLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 2,
  },
  trustLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  navigateButton: {
    marginTop: 20,
    height: 54,
    borderRadius: 999,
    backgroundColor: '#048A43',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#048A43',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  navigatePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  navigateText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  reportUpdateButton: {
    marginTop: 10,
    height: 46,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportUpdateText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  aboutSection: {
    marginTop: 24,
    gap: 10,
  },
  aboutHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  aboutAddressText: {
    fontSize: 14.5,
    color: '#64748B',
    flex: 1,
  },
  aboutHoursText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1E293B',
    flex: 1,
  },
});
