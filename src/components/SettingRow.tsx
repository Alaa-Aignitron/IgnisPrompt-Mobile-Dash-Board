import React from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { theme } from '../theme/theme';

interface SettingRowProps {
  label: string;
  description?: string;
  type: 'switch' | 'slider';
  value: boolean | number;
  onChange: (value: any) => void;
  sliderProps?: {
    min?: number;
    max?: number;
    step?: number;
  };
  style?: ViewStyle;
}

export const SettingRow: React.FC<SettingRowProps> = ({
  label,
  description,
  type,
  value,
  onChange,
  sliderProps = { min: 0, max: 100, step: 1 },
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
      </View>

      {type === 'switch' && (
        <Switch
          value={value as boolean}
          onValueChange={onChange}
          trackColor={{
            false: theme.colors.border,
            true: theme.colors.primaryLight,
          }}
          thumbColor={value ? theme.colors.primary : theme.colors.textTertiary}
          style={styles.control}
        />
      )}

      {type === 'slider' && (
        <View style={styles.sliderContainer}>
          <View style={styles.slider}>
            <View
              style={{
                height: 4,
                backgroundColor: theme.colors.primary,
                width: `${((value as number - (sliderProps.min || 0)) / ((sliderProps.max || 100) - (sliderProps.min || 0))) * 100}%`,
                borderRadius: theme.radius.full,
              }}
            />
          </View>
          <Text style={styles.sliderValue}>
            {Math.round(value as number)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  content: {
    flex: 1,
  },
  label: {
    ...theme.typography.titleMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  description: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  control: {
    marginLeft: theme.spacing.md,
  },
  sliderContainer: {
    flex: 1,
    marginLeft: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  slider: {
    flex: 1,
    height: 40,
  },
  sliderValue: {
    ...theme.typography.titleSmall,
    color: theme.colors.primary,
    minWidth: 40,
    textAlign: 'right',
    fontWeight: '600',
  },
});
