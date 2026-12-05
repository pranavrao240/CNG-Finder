import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChevronRightIcon } from '@/components/home-icons';

export interface ProfileMenuRowProps {
  icon: ReactNode;
  label: string;
  onPress?: () => void;
  rightElement?: ReactNode;
  showDivider?: boolean;
}

export function ProfileMenuRow({
  icon,
  label,
  onPress,
  rightElement,
  showDivider = true,
}: ProfileMenuRowProps) {
  const content = (
    <View style={[styles.row, showDivider && styles.divider]}>
      <View style={styles.left}>
        <View style={styles.iconBox}>{icon}</View>
        <Text style={styles.label}>{label}</Text>
      </View>

      {rightElement ?? <ChevronRightIcon size={18} color="#94A3B8" />}
    </View>
  );

  if (!onPress) {
    return content;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => pressed && styles.pressed}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0F172A',
  },
  pressed: {
    opacity: 0.72,
  },
});
