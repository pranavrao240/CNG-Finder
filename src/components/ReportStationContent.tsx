import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import type { ReportAvailability } from '@/data/reports';

function ReportPumpIllustration() {
  return (
    <Svg width={156} height={106} viewBox="0 0 156 106" fill="none">
      <Defs>
        <LinearGradient id="pumpBodyGrad" x1="68" y1="10" x2="106" y2="96" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#15803D" />
          <Stop offset="100%" stopColor="#065F2E" />
        </LinearGradient>
        <LinearGradient id="pumpScreenGrad" x1="76" y1="22" x2="98" y2="38" gradientUnits="userSpaceOnUse">
          <Stop offset="0%" stopColor="#A7F3D0" />
          <Stop offset="100%" stopColor="#6EE7B7" />
        </LinearGradient>
      </Defs>

      {/* Soft ground glow */}
      <Rect x="18" y="92" width="120" height="8" rx="4" fill="#ECFDF5" />

      {/* Ghost secondary dispenser behind on left */}
      <Rect x="42" y="22" width="30" height="70" rx="5" fill="#E2E8F0" opacity={0.55} />
      <Rect x="47" y="29" width="20" height="14" rx="2.5" fill="#F8FAFC" opacity={0.8} />
      <Rect x="39" y="88" width="36" height="6" rx="2" fill="#CBD5E1" opacity={0.55} />

      {/* Main CNG dispenser pump */}
      <Rect x="70" y="10" width="38" height="82" rx="6" fill="url(#pumpBodyGrad)" />
      {/* Pump screen */}
      <Rect x="76" y="18" width="26" height="16" rx="3" fill="url(#pumpScreenGrad)" />
      <Path d="M80 26h18" stroke="#065F2E" strokeWidth={1.8} strokeLinecap="round" opacity={0.45} />

      {/* Droplet emblem on pump body */}
      <Circle cx="89" cy="56" r="10" fill="#054A24" opacity={0.35} />
      <Path
        d="M89 48c-3.5 4.2-6 7.4-6 10.2a6 6 0 1 0 12 0c0-2.8-2.5-6-6-10.2z"
        fill="#4ADE80"
      />
      <Circle cx="89" cy="58.5" r="2" fill="#065F2E" />

      {/* Pump base */}
      <Rect x="64" y="88" width="50" height="7" rx="2.5" fill="#044E26" />

      {/* Hose & nozzle on right */}
      <Path
        d="M108 32h4c3 0 5 2.2 5 5.2v26.6c0 3-2 5.2-5 5.2h-1.5c-2.5 0-4.2-1.8-4.2-4.2V50"
        stroke="#0F6B36"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M111 22l7 6-2 6"
        stroke="#0F6B36"
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function WhiteCheckBadgeIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
      <Circle cx="14" cy="14" r="13" fill="#22C55E" />
      <Path
        d="M9 14.3l3.2 3.2 6.8-6.8"
        stroke="#FFFFFF"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function OutOfStockBadgeIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
      <Circle cx="14" cy="14" r="13" fill="#EF4444" />
      <Path
        d="M10 10l8 8M18 10l-8 8"
        stroke="#FFFFFF"
        strokeWidth={2.3}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function LongQueueBadgeIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
      <Circle cx="14" cy="14" r="13" fill="#F59E0B" />
      <Circle cx="14" cy="14" r="6.5" stroke="#FFFFFF" strokeWidth={1.8} />
      <Path
        d="M14 10.5v3.8l2.5 1.5"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export interface ReportStationContentProps {
  stationName?: string;
  lastReportedText?: string;
  selectedStatus?: ReportAvailability | null;
  onSelectStatus: (status: ReportAvailability) => void;
  compact?: boolean;
}

export function ReportStationContent({
  stationName,
  lastReportedText = '2 min ago',
  selectedStatus,
  onSelectStatus,
  compact = false,
}: ReportStationContentProps) {
  return (
    <View style={styles.container}>
      {!compact && (
        <View style={styles.illustrationWrapper}>
          <ReportPumpIllustration />
        </View>
      )}

      {stationName && (
        <View style={styles.stationPill}>
          <Text style={styles.stationPillText} numberOfLines={1}>
            {stationName}
          </Text>
        </View>
      )}

      <Text style={[styles.question, compact && styles.questionCompact]}>
        Is CNG available here?
      </Text>
      <Text style={styles.subtitle}>Help other drivers with{'\n'}real-time updates</Text>

      <View style={styles.buttonsList}>
        <Pressable
          onPress={() => onSelectStatus('Available')}
          accessibilityRole="button"
          accessibilityLabel="Report Available"
          style={({ pressed }) => [
            styles.optionButton,
            styles.availableButton,
            selectedStatus === 'Available' && styles.selectedRingAvailable,
            pressed && styles.pressed,
          ]}>
          <View style={styles.leftIcon}>
            <WhiteCheckBadgeIcon />
          </View>
          <Text style={styles.availableLabel}>Available</Text>
        </Pressable>

        <Pressable
          onPress={() => onSelectStatus('Out of Stock')}
          accessibilityRole="button"
          accessibilityLabel="Report Out of Stock"
          style={({ pressed }) => [
            styles.optionButton,
            styles.outOfStockButton,
            selectedStatus === 'Out of Stock' && styles.selectedRingRed,
            pressed && styles.pressed,
          ]}>
          <View style={styles.leftIcon}>
            <OutOfStockBadgeIcon />
          </View>
          <Text style={styles.darkLabel}>Out of Stock</Text>
        </Pressable>

        <Pressable
          onPress={() => onSelectStatus('Long Queue')}
          accessibilityRole="button"
          accessibilityLabel="Report Long Queue"
          style={({ pressed }) => [
            styles.optionButton,
            styles.longQueueButton,
            selectedStatus === 'Long Queue' && styles.selectedRingAmber,
            pressed && styles.pressed,
          ]}>
          <View style={styles.leftIcon}>
            <LongQueueBadgeIcon />
          </View>
          <Text style={styles.darkLabel}>Long Queue</Text>
        </Pressable>
      </View>

      <Text style={styles.footerText}>Last reported • {lastReportedText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  illustrationWrapper: {
    marginTop: 8,
    marginBottom: 18,
    alignItems: 'center',
  },
  stationPill: {
    backgroundColor: '#EEF6F1',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#CBE7D6',
  },
  stationPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#04783A',
  },
  question: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
  },
  questionCompact: {
    fontSize: 20,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
  },
  buttonsList: {
    width: '100%',
    marginTop: 26,
    gap: 14,
  },
  optionButton: {
    width: '100%',
    height: 58,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  leftIcon: {
    position: 'absolute',
    left: 18,
  },
  availableButton: {
    backgroundColor: '#04783A',
    shadowColor: '#04783A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 3,
  },
  outOfStockButton: {
    backgroundColor: '#FDE4E4',
  },
  longQueueButton: {
    backgroundColor: '#FEF0C7',
  },
  selectedRingAvailable: {
    borderWidth: 2.5,
    borderColor: '#86EFAC',
  },
  selectedRingRed: {
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  selectedRingAmber: {
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  availableLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  darkLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
  footerText: {
    marginTop: 22,
    fontSize: 13.5,
    color: '#64748B',
    textAlign: 'center',
  },
});
