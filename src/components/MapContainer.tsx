import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CrosshairIcon } from '@/components/home-icons';

export interface MapContainerProps {
  /** Mount Google Maps (<MapView />) here when integrating react-native-maps */
  children?: ReactNode;
  onPressRecenter?: () => void;
  recenterBottomOffset?: number;
}

export function MapContainer({
  children,
  onPressRecenter,
  recenterBottomOffset = 16,
}: MapContainerProps) {
  return (
    <View style={styles.container}>
      {/* Empty Google Map container slot */}
      <View style={styles.mapCanvas}>{children}</View>

      {/* Floating GPS recenter button */}
      <Pressable
        onPress={onPressRecenter}
        accessibilityRole="button"
        accessibilityLabel="Center map on current location"
        style={({ pressed }) => [
          styles.recenterButton,
          { bottom: recenterBottomOffset },
          pressed && styles.recenterPressed,
        ]}>
        <CrosshairIcon size={22} color="#0F172A" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDF2F7',
    position: 'relative',
  },
  mapCanvas: {
    flex: 1,
  },
  recenterButton: {
    position: 'absolute',
    right: 16,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 5,
  },
  recenterPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
});
