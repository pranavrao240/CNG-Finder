import { router } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { StationCard } from '@/components/StationCard';
import type { CngStation } from '@/data/stations';

const COLLAPSED_HEIGHT = 128;

export interface StationBottomSliderProps {
  stations: CngStation[];
  onSelectStation?: (station: CngStation) => void;
}

export function StationBottomSlider({ stations, onSelectStation }: StationBottomSliderProps) {
  const { height: windowHeight } = useWindowDimensions();
  const expandedHeight = Math.min(Math.max(Math.round(windowHeight * 0.55), 340), 480);

  const [expanded, setExpanded] = useState(false);
  const expandedRef = useRef(false);
  const animatedHeight = useRef(new Animated.Value(COLLAPSED_HEIGHT)).current;
  const currentHeightRef = useRef(COLLAPSED_HEIGHT);
  const dragStartHeightRef = useRef(COLLAPSED_HEIGHT);

  const snapTo = useCallback(
    (shouldExpand: boolean) => {
      const target = shouldExpand ? expandedHeight : COLLAPSED_HEIGHT;
      expandedRef.current = shouldExpand;
      setExpanded(shouldExpand);
      currentHeightRef.current = target;

      Animated.spring(animatedHeight, {
        toValue: target,
        useNativeDriver: false,
        damping: 24,
        stiffness: 240,
        mass: 0.9,
      }).start();
    },
    [animatedHeight, expandedHeight]
  );

  const handlePanResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onStartShouldSetPanResponderCapture: () => false,
        onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 3,
        onMoveShouldSetPanResponderCapture: (_, gestureState) => Math.abs(gestureState.dy) > 3,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          animatedHeight.stopAnimation((value) => {
            currentHeightRef.current = value;
            dragStartHeightRef.current = value;
          });
        },
        onPanResponderMove: (_, gestureState) => {
          const next = Math.max(
            COLLAPSED_HEIGHT,
            Math.min(expandedHeight, dragStartHeightRef.current - gestureState.dy)
          );
          currentHeightRef.current = next;
          animatedHeight.setValue(next);
        },
        onPanResponderRelease: (_, gestureState) => {
          // Treat minimal movement as a tap on the drag handle to toggle open/closed
          if (Math.abs(gestureState.dy) < 6 && Math.abs(gestureState.dx) < 6) {
            snapTo(!expandedRef.current);
            return;
          }

          const midpoint = (COLLAPSED_HEIGHT + expandedHeight) / 2;
          if (gestureState.vy < -0.3) {
            snapTo(true);
          } else if (gestureState.vy > 0.3) {
            snapTo(false);
          } else {
            snapTo(currentHeightRef.current >= midpoint);
          }
        },
        onPanResponderTerminate: () => {
          const midpoint = (COLLAPSED_HEIGHT + expandedHeight) / 2;
          snapTo(currentHeightRef.current >= midpoint);
        },
      }),
    [animatedHeight, expandedHeight, snapTo]
  );

  // When collapsed, also allow dragging upward from anywhere on the preview card
  const collapsedCardPanResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          !expandedRef.current &&
          Math.abs(gestureState.dy) > 6 &&
          Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onMoveShouldSetPanResponderCapture: (_, gestureState) =>
          !expandedRef.current &&
          Math.abs(gestureState.dy) > 8 &&
          Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
          animatedHeight.stopAnimation((value) => {
            currentHeightRef.current = value;
            dragStartHeightRef.current = value;
          });
        },
        onPanResponderMove: (_, gestureState) => {
          const next = Math.max(
            COLLAPSED_HEIGHT,
            Math.min(expandedHeight, dragStartHeightRef.current - gestureState.dy)
          );
          currentHeightRef.current = next;
          animatedHeight.setValue(next);
        },
        onPanResponderRelease: (_, gestureState) => {
          const midpoint = (COLLAPSED_HEIGHT + expandedHeight) / 2;
          if (gestureState.vy < -0.3 || gestureState.dy < -30) {
            snapTo(true);
          } else if (gestureState.vy > 0.3) {
            snapTo(false);
          } else {
            snapTo(currentHeightRef.current >= midpoint);
          }
        },
      }),
    [animatedHeight, expandedHeight, snapTo]
  );

  return (
    <Animated.View style={[styles.sheet, { height: animatedHeight }]}>
      {/* Generous draggable handle area (drag up/down or tap to toggle) */}
      <View
        {...handlePanResponder.panHandlers}
        accessibilityRole="adjustable"
        accessibilityLabel={expanded ? 'Drag down to collapse CNG pumps list' : 'Drag up to view CNG pumps list'}
        style={styles.handleArea}>
        <View style={styles.handlePill} />
      </View>

      {expanded && (
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>Nearby CNG Pumps ({stations.length})</Text>
          <Pressable
            onPress={() => router.push('/nearby')}
            accessibilityRole="button"
            accessibilityLabel="View all nearby stations">
            <Text style={styles.sheetAction}>See all</Text>
          </Pressable>
        </View>
      )}

      {/* Scrollable CNG pumps list */}
      <View style={styles.listContainer} {...collapsedCardPanResponder.panHandlers}>
        <FlatList
          data={stations}
          keyExtractor={(item) => item.id}
          scrollEnabled={expanded}
          nestedScrollEnabled
          showsVerticalScrollIndicator={expanded}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No CNG stations match your search.</Text>
            </View>
          }
          renderItem={({ item }) => <StationCard station={item} onPress={onSelectStation} />}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 10,
  },
  handleArea: {
    paddingTop: 12,
    paddingBottom: 8,
    alignItems: 'center',
  },
  handlePill: {
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#CBD5E1',
  },
  sheetHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 2,
  },
  sheetTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  sheetAction: {
    fontSize: 13,
    fontWeight: '600',
    color: '#15803D',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 4,
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
  },
});
