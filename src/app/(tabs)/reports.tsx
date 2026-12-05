import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChevronRightIcon } from '@/components/home-icons';
import { ReportStationContent } from '@/components/ReportStationContent';
import {
  addStationReport,
  getLatestReportForStation,
  useStationReports,
  type ReportAvailability,
} from '@/data/reports';
import { MOCK_STATIONS } from '@/data/stations';

const REPORT_BADGE_THEME: Record<ReportAvailability, { bg: string; dot: string; text: string }> = {
  Available: { bg: '#E6F7ED', dot: '#16A34A', text: '#166534' },
  'Out of Stock': { bg: '#FEE2E2', dot: '#EF4444', text: '#B91C1C' },
  'Long Queue': { bg: '#FEF0C7', dot: '#F59E0B', text: '#B45309' },
};

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const { reports, totalCount } = useStationReports();
  const [selectedStationId, setSelectedStationId] = useState(MOCK_STATIONS[0].id);
  const [justSubmitted, setJustSubmitted] = useState<ReportAvailability | null>(null);

  const selectedStation =
    MOCK_STATIONS.find((s) => s.id === selectedStationId) ?? MOCK_STATIONS[0];
  const latestReport = getLatestReportForStation(selectedStation.id, reports);

  const handleQuickReport = (status: ReportAvailability) => {
    addStationReport(selectedStation.id, selectedStation.name, status);
    setJustSubmitted(status);
  };

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top, 16) + 8, paddingBottom: 28 },
        ]}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Reports</Text>
            <Text style={styles.subtitle}>{totalCount} community updates shared</Text>
          </View>

          <Pressable
            onPress={() =>
              router.push({
                pathname: '/report-station',
                params: { stationId: selectedStation.id },
              })
            }
            accessibilityRole="button"
            accessibilityLabel="Open Report Station page"
            style={({ pressed }) => [styles.newReportButton, pressed && styles.pressed]}>
            <Text style={styles.newReportText}>+ Report</Text>
          </Pressable>
        </View>

        {/* Station Picker + Quick Report Card */}
        <View style={styles.quickCard}>
          <Text style={styles.sectionLabel}>Select Nearby Station</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.stationChips}>
            {MOCK_STATIONS.map((station) => {
              const isSelected = station.id === selectedStation.id;
              return (
                <Pressable
                  key={station.id}
                  onPress={() => {
                    setSelectedStationId(station.id);
                    setJustSubmitted(null);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.stationChip,
                    isSelected ? styles.stationChipActive : styles.stationChipInactive,
                    pressed && styles.pressed,
                  ]}>
                  <Text
                    style={[
                      styles.stationChipText,
                      isSelected && styles.stationChipTextActive,
                    ]}>
                    {station.name} ({station.distanceKm} km)
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <ReportStationContent
            compact
            lastReportedText={latestReport?.reportedAt ?? '2 min ago'}
            selectedStatus={justSubmitted}
            onSelectStatus={handleQuickReport}
          />
        </View>

        {/* Submitted Reports History */}
        <View style={styles.historySection}>
          <Text style={styles.historyTitle}>Recent Submitted Reports</Text>

          <View style={styles.historyList}>
            {reports.map((report) => {
              const badge = REPORT_BADGE_THEME[report.status];
              return (
                <Pressable
                  key={report.id}
                  onPress={() =>
                    router.push({
                      pathname: '/(tabs)/station',
                      params: { stationId: report.stationId },
                    })
                  }
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.historyRow, pressed && styles.pressed]}>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyStation}>{report.stationName}</Text>
                    <Text style={styles.historyTime}>{report.reportedAt}</Text>
                  </View>

                  <View style={styles.historyRight}>
                    <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                      <View style={[styles.badgeDot, { backgroundColor: badge.dot }]} />
                      <Text style={[styles.badgeText, { color: badge.text }]}>{report.status}</Text>
                    </View>
                    <ChevronRightIcon size={16} color="#94A3B8" />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13.5,
    color: '#64748B',
  },
  newReportButton: {
    backgroundColor: '#04783A',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  newReportText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.78,
  },
  quickCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  stationChips: {
    gap: 8,
    paddingBottom: 16,
  },
  stationChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  stationChipActive: {
    backgroundColor: '#0F172A',
  },
  stationChipInactive: {
    backgroundColor: '#F1F5F9',
  },
  stationChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  stationChipTextActive: {
    color: '#FFFFFF',
  },
  historySection: {
    marginTop: 24,
  },
  historyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  historyList: {
    gap: 10,
  },
  historyRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  historyInfo: {
    flex: 1,
    gap: 3,
  },
  historyStation: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  historyTime: {
    fontSize: 12.5,
    color: '#64748B',
  },
  historyRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
