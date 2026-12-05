import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BellFilledIcon,
  HeartFilledIcon,
  InfoFilledIcon,
  ReportDocumentIcon,
  SettingsGearIcon,
} from '@/components/profile-icons';
import { ProfileMenuRow } from '@/components/ProfileMenuRow';
import { CheckCircleIcon } from '@/components/station-icons';
import { useStationReports } from '@/data/reports';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { totalCount } = useStationReports();

  const handleAbout = () => {
    Alert.alert(
      'CNG SmartFinder',
      'Version 1.0.0\nFind nearby CNG stations, check live queue & availability, and navigate faster.'
    );
  };

  const handleSettings = () => {
    Alert.alert('Settings', 'Account preferences and saved vehicles coming soon.');
  };

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top, 16) + 8, paddingBottom: 28 },
        ]}>
        {/* Top Settings Action */}
        <View style={styles.topBar}>
          <Pressable
            onPress={handleSettings}
            accessibilityRole="button"
            accessibilityLabel="Settings"
            style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}>
            <SettingsGearIcon size={24} color="#0F172A" />
          </Pressable>
        </View>

        {/* Avatar & User Info */}
        <View style={styles.profileHeader}>
          <Image
            source={require('@/assets/images/profile-avatar.jpg')}
            style={styles.avatar}
            contentFit="cover"
          />
          <Text style={styles.userName}>Pranav Rao</Text>
          <Text style={styles.userEmail}>pranavrao240@gmail.com</Text>
        </View>

        {/* Trust Score & Reports Summary Card */}
        <View style={styles.statsCard}>
          <View style={styles.statColumn}>
            <View style={styles.statValueRow}>
              <CheckCircleIcon size={22} circleColor="#048A43" checkColor="#FFFFFF" />
              <Text style={styles.statValue}>92%</Text>
            </View>
            <Text style={styles.statLabel}>Trust Score</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statColumn}>
            <View style={styles.statValueRow}>
              <Text style={styles.statValue}>{totalCount}</Text>
            </View>
            <Text style={styles.statLabel}>Reports</Text>
          </View>
        </View>

        {/* Menu List */}
        <View style={styles.menuList}>
          <ProfileMenuRow
            icon={<ReportDocumentIcon size={20} color="#0F2A22" />}
            label="My Reports"
            onPress={() => router.push('/(tabs)/reports')}
          />

          <ProfileMenuRow
            icon={<HeartFilledIcon size={20} color="#0F2A22" />}
            label="Favorites"
            onPress={() => router.push('/nearby')}
          />

          <ProfileMenuRow
            icon={<BellFilledIcon size={20} color="#0F2A22" />}
            label="Notifications"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#CBD5E1', true: '#048A43' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#CBD5E1"
                accessibilityLabel="Toggle notifications"
              />
            }
          />

          <ProfileMenuRow
            icon={<InfoFilledIcon size={20} color="#0F2A22" />}
            label="About CNG SmartFinder"
            onPress={handleAbout}
          />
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
    paddingHorizontal: 22,
  },
  topBar: {
    alignItems: 'flex-end',
  },
  settingsButton: {
    padding: 6,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.65,
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: 4,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#C7D5CF',
  },
  userName: {
    marginTop: 14,
    fontSize: 23,
    fontWeight: '800',
    color: '#0F172A',
  },
  userEmail: {
    marginTop: 4,
    fontSize: 14.5,
    fontWeight: '400',
    color: '#64748B',
  },
  statsCard: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 26,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#64748B',
  },
  statDivider: {
    width: 1,
    height: 44,
    backgroundColor: '#F1F5F9',
  },
  menuList: {
    marginTop: 22,
  },
});
