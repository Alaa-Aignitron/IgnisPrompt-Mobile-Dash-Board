import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { theme } from '../theme/theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'filled' | 'outlined';
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  style,
  variant = 'filled',
}) => {
  const isOutlined = variant === 'outlined';
  const backgroundColor = selected
    ? theme.colors.primary
    : isOutlined
    ? 'transparent'
    : theme.colors.surface;
  const textColor = selected ? theme.colors.surface : theme.colors.textPrimary;
  const borderColor = selected ? theme.colors.primary : theme.colors.border;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor,
          borderColor,
          borderWidth: isOutlined ? 1 : 0,
        },
        style,
      ]}
    >
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.full,
    ...theme.elevation.sm,
  },
  label: {
    ...theme.typography.labelMedium,
    fontWeight: '600',
  },
});
