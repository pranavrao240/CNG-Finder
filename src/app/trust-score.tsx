import { LinearGradient } from 'expo-linear-gradient';
import { NavigationBar } from 'expo-navigation-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArrowLeftIcon, CheckCircleIcon } from '@/components/station-icons';
import { LightbulbIcon, ShieldCheckIcon, TrustScoreGauge } from '@/components/TrustScoreGauge';
import { MOCK_STATIONS } from '@/data/stations';

const TRUST_HIGHLIGHTS = [
  'Live availability reports',
  'Verified by drivers',
  'Regular updates',
];

function getReliabilityLabel(score: number): string {
  if (score >= 85) return 'Reliable';
  if (score >= 70) return 'Good';
  return 'Moderate';
}

export default function TrustScoreScreen() {
  const insets = useSafeAreaInsets();
  const { stationId } = useLocalSearchParams<{ stationId?: string }>();

  const station = MOCK_STATIONS.find((item) => item.id === stationId) ?? MOCK_STATIONS[0];
  const score = station.trustScore;
  const label = getReliabilityLabel(score);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <NavigationBar style="dark" />

      {/* Top Dark Emerald TrustScore Section */}
      <LinearGradient
        colors={['#041A0F', '#072A18', '#062415']}
        locations={[0, 0.55, 1]}
        style={[styles.heroSection, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
        {/* Back button */}
        <View style={styles.topRow}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
            <ArrowLeftIcon size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Shield Icon + Title */}
        <View style={styles.headerBlock}>
          <ShieldCheckIcon size={42} />
          <Text style={styles.title}>TrustScore</Text>
        </View>

        {/* Circular Progress Gauge */}
        <View style={styles.gaugeWrapper}>
          <TrustScoreGauge score={score} label={label} size={196} />
        </View>

        {/* Community Report Subtitle */}
        <Text style={styles.communitySubtitle}>Based on 1.2k+ community reports</Text>
      </LinearGradient>

      {/* Overlapping White Rounded Breakdown Card */}
      <View style={styles.sheet}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.sheetContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 16 },
          ]}>
          <View style={styles.checklist}>
            {TRUST_HIGHLIGHTS.map((item) => (
              <View key={item} style={styles.checkRow}>
                <CheckCircleIcon size={24} circleColor="#048A43" checkColor="#FFFFFF" />
                <Text style={styles.checkLabel}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.tipBox}>
            <LightbulbIcon size={34} />
            <Text style={styles.tipText}>
              A high TrustScore means more reliable information.
            </Text>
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
  heroSection: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.72,
  },
  headerBlock: {
    alignItems: 'center',
    marginTop: 2,
    gap: 8,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  gaugeWrapper: {
    marginTop: 22,
    marginBottom: 20,
  },
  communitySubtitle: {
    fontSize: 14.5,
    fontWeight: '400',
    color: '#D1E7DA',
    textAlign: 'center',
  },
  sheet: {
    flex: 1,
    marginTop: -22,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  sheetContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 30,
    justifyContent: 'space-between',
    gap: 28,
  },
  checklist: {
    gap: 20,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  checkLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0F172A',
  },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tipText: {
    flex: 1,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '500',
    color: '#1E293B',
  },
});
