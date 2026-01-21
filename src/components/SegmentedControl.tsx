import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { theme } from '../theme/theme';

export type SegmentOption = 'day' | 'week' | 'month';

interface SegmentedControlProps {
  options: SegmentOption[];
  value: SegmentOption;
  onChange: (option: SegmentOption) => void;
  style?: ViewStyle;
}

const labelMap: Record<SegmentOption, string> = {
  day: 'Day',
  week: 'Week',
  month: 'Month',
};

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  value,
  onChange,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {options.map((option) => (
        <Pressable
          key={option}
          onPress={() => onChange(option)}
          style={[
            styles.segment,
            value === option && styles.segmentActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              value === option && styles.segmentTextActive,
            ]}
          >
            {labelMap[option]}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xs,
    ...theme.elevation.sm,
  },
  segment: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    alignItems: 'center',
    borderRadius: theme.radius.md,
  },
  segmentActive: {
    backgroundColor: theme.colors.primary,
  },
  segmentText: {
    ...theme.typography.labelMedium,
    color: theme.colors.textSecondary,
  },
  segmentTextActive: {
    color: theme.colors.surface,
  },
});
