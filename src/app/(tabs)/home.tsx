import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { HomeAppBar } from '@/components/HomeAppBar';
import { MapContainer } from '@/components/MapContainer';
import { StationBottomSlider } from '@/components/StationBottomSlider';
import { MOCK_STATIONS, type CngStation } from '@/data/stations';
import { router } from 'expo-router';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MOCK_STATIONS;
    return MOCK_STATIONS.filter(
      (station) =>
        station.name.toLowerCase().includes(query) ||
        station.address.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSelectStation = (station: CngStation) => {
    router.push({ pathname: '/(tabs)/station', params: { stationId: station.id } });
  };

  return (
    <View style={styles.root}>
      <HomeAppBar
        city="Nashik"
        userName="Pranav"
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
      />

      <View style={styles.mapSection}>
        <MapContainer recenterBottomOffset={142} />
        <StationBottomSlider stations={filteredStations} onSelectStation={handleSelectStation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mapSection: {
    flex: 1,
    backgroundColor: '#EDF2F7',
  },
});
