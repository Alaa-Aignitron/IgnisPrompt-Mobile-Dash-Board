import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { PillCard } from '../components/PillCard';
import { ProgressRing } from '../components/ProgressRing';
import { theme } from '../theme/theme';
import { useAppStore } from '../store/appStore';
import { formatCo2, formatEnergy } from '../utils/format';

export default function DashboardScreen() {
  const {
    localRequestCount,
    cloudRequestCount,
    totalCo2Saved,
    totalWhSaved,
    getEcoScore,
    currentStreak,
  } = useAppStore();

  const ecoScore = useMemo(() => getEcoScore(), [getEcoScore]);
  const totalRequests = localRequestCount + cloudRequestCount;
  const localPercentage = totalRequests > 0
    ? (localRequestCount / totalRequests) * 100
    : 0;

  return (
    <Screen scrollable>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>AI Environmental Impact</Text>
          <Text style={styles.subtitle}>
            Your sustainable AI journey
          </Text>
        </View>

        {/* Eco Score Ring */}
        <View style={styles.ecoScoreContainer}>
          <ProgressRing
            size={180}
            strokeWidth={14}
            value={ecoScore}
            maxValue={100}
            label="Eco Score"
            showPercentage={true}
          />
        </View>

        {/* Streak Badge */}
        <View style={styles.streakBadge}>
          <MaterialCommunityIcons
            name="fire"
            size={16}
            color="#FF6B35"
          />
          <Text style={styles.streakText}>
            {currentStreak} Day Streak
          </Text>
        </View>

        {/* Impact Metrics */}
        <View style={styles.metricsContainer}>
          <PillCard
            label="CO₂ Saved"
            value={formatCo2(totalCo2Saved)}
            icon={
              <MaterialCommunityIcons
                name="leaf"
                size={24}
                color={theme.colors.primary}
              />
            }
            highlighted={false}
          />

          <PillCard
            label="Energy Preserved"
            value={formatEnergy(totalWhSaved)}
            icon={
              <MaterialCommunityIcons
                name="lightning-bolt"
                size={24}
                color={theme.colors.primary}
              />
            }
            highlighted={false}
          />
        </View>

        {/* Insight Card */}
        <View style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <MaterialCommunityIcons
              name="lightbulb-outline"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.insightTitle}>Your Progress</Text>
          </View>

          <View style={styles.insightContent}>
            <View style={styles.insightRow}>
              <Text style={styles.insightLabel}>Local Requests</Text>
              <Text style={styles.insightValue}>{localRequestCount}</Text>
            </View>
            <View style={styles.insightDivider} />

            <View style={styles.insightRow}>
              <Text style={styles.insightLabel}>Cloud Requests</Text>
              <Text style={styles.insightValue}>{cloudRequestCount}</Text>
            </View>
            <View style={styles.insightDivider} />

            <View style={styles.insightRow}>
              <Text style={styles.insightLabel}>Local Routing</Text>
              <Text style={styles.insightValue}>
                {Math.round(localPercentage)}%
              </Text>
            </View>
          </View>

          <Text style={styles.insightFooter}>
            Keep routing more queries locally to boost your eco score!
          </Text>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 16 }} />
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.displayMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    fontWeight: '700',
  },
  subtitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textSecondary,
  },
  ecoScoreContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.full,
    marginBottom: theme.spacing.xl,
    alignSelf: 'center',
    ...theme.elevation.sm,
  },
  streakText: {
    ...theme.typography.labelMedium,
    color: theme.colors.textPrimary,
    marginLeft: theme.spacing.sm,
    fontWeight: '600',
  },
  metricsContainer: {
    marginBottom: theme.spacing.xl,
  },
  insightCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    ...theme.elevation.md,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  insightTitle: {
    ...theme.typography.titleMedium,
    color: theme.colors.primary,
    marginLeft: theme.spacing.sm,
    fontWeight: '600',
  },
  insightContent: {
    marginBottom: theme.spacing.md,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  insightLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textSecondary,
  },
  insightValue: {
    ...theme.typography.titleSmall,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  insightDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
  insightFooter: {
    ...theme.typography.bodySmall,
    color: theme.colors.textTertiary,
    fontStyle: 'italic',
  },
});
