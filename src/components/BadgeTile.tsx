import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

interface BadgeTileProps {
  name: string;
  imagePath: string;
  unlocked: boolean;
  progress?: number;
  target?: number;
  onPress?: () => void;
  style?: ViewStyle;
}

export const BadgeTile: React.FC<BadgeTileProps> = ({
  name,
  imagePath,
  unlocked,
  progress = 0,
  target = 100,
  onPress,
  style,
}) => {
  const progressPercentage = target > 0 ? (progress / target) * 100 : 0;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, style]}
    >
      <View style={styles.imageContainer}>
        <View
          style={[
            styles.imagePlaceholder,
            !unlocked && styles.imageLocked,
          ]}
        >
          {/* Placeholder for badge image */}
          <MaterialCommunityIcons
            name={unlocked ? 'medal' : 'lock'}
            size={48}
            color={unlocked ? theme.colors.primary : theme.colors.textTertiary}
          />
        </View>

        {!unlocked && (
          <View style={styles.lockOverlay}>
            <MaterialCommunityIcons
              name="lock"
              size={32}
              color={theme.colors.surface}
            />
          </View>
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {name}
      </Text>

      {!unlocked && target && (
        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressBar,
              { width: `${Math.min(progressPercentage, 100)}%` },
            ]}
          />
        </View>
      )}

      {!unlocked && target && (
        <Text style={styles.progressText}>
          {progress} / {target}
        </Text>
      )}

      {unlocked && (
        <View style={styles.unlockedBadge}>
          <MaterialCommunityIcons
            name="check-circle"
            size={16}
            color={theme.colors.success}
          />
          <Text style={styles.unlockedText}>Unlocked</Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    ...theme.elevation.md,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: theme.spacing.md,
    width: '100%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageLocked: {
    opacity: 0.5,
  },
  lockOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: theme.radius.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    ...theme.typography.titleSmall,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
    fontWeight: '600',
  },
  progressContainer: {
    width: '100%',
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.full,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.full,
  },
  progressText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textTertiary,
  },
  unlockedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  unlockedText: {
    ...theme.typography.labelSmall,
    color: theme.colors.success,
    marginLeft: theme.spacing.xs,
  },
});
