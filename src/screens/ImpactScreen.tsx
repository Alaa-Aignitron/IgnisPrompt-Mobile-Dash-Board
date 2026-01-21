import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { SegmentedControl, type SegmentOption } from '../components/SegmentedControl';
import { theme } from '../theme/theme';
import {
  generateMockImpactData,
  generateWeeklyImpact,
  generateMonthlyImpact,
  mockImpactBreakdown,
} from '../data/impactMock';
import { formatCo2, formatEnergy } from '../utils/format';

const mockData = generateMockImpactData();

export default function ImpactScreen() {
  const [timeRange, setTimeRange] = useState<SegmentOption>('week');

  const chartData = useMemo(() => {
    switch (timeRange) {
      case 'day':
        return mockData.slice(-1).map((d, i) => ({
          x: i + 1,
          y: d.totalCo2,
          date: d.date,
        }));
      case 'week':
        const weekData = generateWeeklyImpact(mockData);
        return weekData.map((d, i) => ({
          x: i + 1,
          y: d.totalCo2,
          date: d.date,
        }));
      case 'month':
        const monthData = generateMonthlyImpact(mockData);
        return monthData.map((d, i) => ({
          x: i + 1,
          y: d.totalCo2,
          date: d.date,
        }));
    }
  }, [timeRange]);

  return (
    <Screen scrollable>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Impact Hub</Text>
          <Text style={styles.subtitle}>
            Track your environmental savings
          </Text>
        </View>

        {/* Time Range Control */}
        <View style={styles.controlContainer}>
          <SegmentedControl
            options={['day', 'week', 'month']}
            value={timeRange}
            onChange={setTimeRange}
          />
        </View>

        {/* Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>
            Politeness Pollution Avoided
          </Text>
          <View style={styles.mockChart}>
            <View style={styles.chartBars}>
              {chartData && chartData.length > 0 ? (
                chartData.map((item, idx) => {
                  const maxY = Math.max(...chartData.map(d => d.y), 1);
                  return (
                    <View key={idx} style={styles.barContainer}>
                      <View
                        style={[
                          styles.bar,
                          { height: `${(item.y / maxY) * 150}%` },
                        ]}
                      />
                      <Text style={styles.barLabel}>{item.x}</Text>
                    </View>
                  );
                })
              ) : (
                <Text style={styles.noDataText}>No data available</Text>
              )}
            </View>
          </View>
          <Text style={styles.chartSubtitle}>
            CO₂ Saved (grams) - {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}
          </Text>
        </View>

        {/* Breakdown Section */}
        <View style={styles.breakdownContainer}>
          <Text style={styles.breakdownTitle}>Impact Breakdown</Text>

          {mockImpactBreakdown.map((item, index) => (
            <View key={index}>
              <View style={styles.breakdownItem}>
                <View style={styles.breakdownLeft}>
                  <Text style={styles.breakdownCategory}>
                    {item.category}
                  </Text>
                  <Text style={styles.breakdownCount}>
                    {item.count} requests
                  </Text>
                </View>
                <View style={styles.breakdownRight}>
                  <View style={styles.breakdownStat}>
                    <MaterialCommunityIcons
                      name="leaf"
                      size={14}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.breakdownStatText}>
                      {formatCo2(item.co2Avoided)}
                    </Text>
                  </View>
                  <View style={styles.breakdownStat}>
                    <MaterialCommunityIcons
                      name="lightning-bolt"
                      size={14}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.breakdownStatText}>
                      {formatEnergy(item.whSaved)}
                    </Text>
                  </View>
                </View>
              </View>
              {index < mockImpactBreakdown.length - 1 && (
                <View style={styles.breakdownDivider} />
              )}
            </View>
          ))}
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
  controlContainer: {
    marginBottom: theme.spacing.xl,
  },
  chartContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    ...theme.elevation.md,
  },
  chartTitle: {
    ...theme.typography.titleMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    fontWeight: 600 as const,
  },
  mockChart: {
    height: 200,
    marginBottom: theme.spacing.md,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 150,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: '60%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    minHeight: 10,
  },
  barLabel: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
  noDataText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textTertiary,
    textAlign: 'center',
    flex: 1,
  },
  chartSubtitle: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  breakdownContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    ...theme.elevation.md,
  },
  breakdownTitle: {
    ...theme.typography.titleMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  breakdownLeft: {
    flex: 1,
  },
  breakdownRight: {
    alignItems: 'flex-end',
  },
  breakdownCategory: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textPrimary,
    fontWeight: '500',
    marginBottom: theme.spacing.xs,
  },
  breakdownCount: {
    ...theme.typography.bodySmall,
    color: theme.colors.textTertiary,
  },
  breakdownStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.xs,
  },
  breakdownStatText: {
    ...theme.typography.bodySmall,
    color: theme.colors.primary,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
  breakdownDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
});
