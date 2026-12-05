import type { BottomTabBarProps } from 'expo-router/tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  NavHomeIcon,
  NavMapIcon,
  NavProfileIcon,
  NavReportsIcon,
} from '@/components/home-icons';

const ACTIVE_COLOR = '#15803D';
const INACTIVE_COLOR = '#64748B';

const TAB_CONFIG: Record<string, { label: string }> = {
  home: { label: 'Home' },
  map: { label: 'Map' },
  reports: { label: 'Reports' },
  profile: { label: 'Profile' },
};

export function BottomNavBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const activeRouteName = state.routes[state.index]?.name;
  if (!activeRouteName || !TAB_CONFIG[activeRouteName]) {
    return null;
  }

  const renderIcon = (routeName: string, isFocused: boolean) => {
    const color = isFocused ? ACTIVE_COLOR : INACTIVE_COLOR;
    switch (routeName) {
      case 'home':
        return <NavHomeIcon size={24} color={color} filled={isFocused} />;
      case 'map':
        return <NavMapIcon size={24} color={color} />;
      case 'reports':
        return <NavReportsIcon size={24} color={color} />;
      case 'profile':
        return <NavProfileIcon size={24} color={color} filled={isFocused} />;
      default:
        return <NavHomeIcon size={24} color={color} filled={isFocused} />;
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {state.routes.map((route, index) => {
        const config = TAB_CONFIG[route.name];
        if (!config) return null;

        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const label = config.label ?? options.title ?? route.name;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={label}
            style={({ pressed }) => [styles.tabButton, pressed && styles.tabPressed]}>
            {renderIcon(route.name, isFocused)}
            <Text style={[styles.label, { color: isFocused ? ACTIVE_COLOR : INACTIVE_COLOR }]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 2,
  },
  tabPressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});
