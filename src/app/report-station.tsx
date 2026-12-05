import { NavigationBar } from 'expo-navigation-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ReportStationContent } from '@/components/ReportStationContent';
import { ArrowLeftIcon } from '@/components/station-icons';
import {
  addStationReport,
  getLatestReportForStation,
  useStationReports,
  type ReportAvailability,
} from '@/data/reports';
import { MOCK_STATIONS } from '@/data/stations';

export default function ReportStationScreen() {
  const insets = useSafeAreaInsets();
  const { stationId } = useLocalSearchParams<{ stationId?: string }>();
  const { reports } = useStationReports();

  const station = MOCK_STATIONS.find((item) => item.id === stationId) ?? MOCK_STATIONS[0];
  const latestReport = getLatestReportForStation(station.id, reports);

  const [submittedStatus, setSubmittedStatus] = useState<ReportAvailability | null>(null);

  const handleSelectStatus = (status: ReportAvailability) => {
    addStationReport(station.id, station.name, status);
    setSubmittedStatus(status);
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

        <Text style={styles.headerTitle}>Report Station</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 20) + 16 },
        ]}>
        <ReportStationContent
          stationName={station.name}
          lastReportedText={latestReport?.reportedAt ?? '2 min ago'}
          selectedStatus={submittedStatus}
          onSelectStatus={handleSelectStatus}
        />

        {submittedStatus && (
          <View style={styles.confirmationCard}>
            <Text style={styles.confirmationText}>
              Thanks! Reported <Text style={styles.bold}>{submittedStatus}</Text> for{' '}
              <Text style={styles.bold}>{station.name}</Text>.
            </Text>
            <Pressable
              onPress={() => router.replace('/(tabs)/reports')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.viewReportsLink, pressed && styles.pressed]}>
              <Text style={styles.viewReportsText}>View My Reports →</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 8,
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
    fontSize: 18,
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
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    justifyContent: 'center',
  },
  confirmationCard: {
    marginTop: 22,
    backgroundColor: '#EEF6F1',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#CBE7D6',
    alignItems: 'center',
    gap: 8,
  },
  confirmationText: {
    fontSize: 13.5,
    color: '#064E3B',
    textAlign: 'center',
    lineHeight: 19,
  },
  bold: {
    fontWeight: '700',
  },
  viewReportsLink: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  viewReportsText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#04783A',
  },
});
