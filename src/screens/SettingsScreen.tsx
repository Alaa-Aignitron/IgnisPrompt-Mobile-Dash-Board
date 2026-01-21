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
import { SettingRow } from '../components/SettingRow';
import { theme } from '../theme/theme';
import { useAppStore } from '../store/appStore';

export default function SettingsScreen() {
  const {
    useLocalInference,
    setUseLocalInference,
    computeThreshold,
    setComputeThreshold,
    routeGreetingsLocally,
    setRouteGreetingsLocally,
    routeThanksLocally,
    setRouteThanksLocally,
    routeGrammarLocally,
    setRouteGrammarLocally,
    alwaysCloudLongPrompts,
    setAlwaysCloudLongPrompts,
    getLastFiveDecisions,
  } = useAppStore();

  const lastDecisions = useMemo(() => getLastFiveDecisions(), [getLastFiveDecisions]);

  return (
    <Screen scrollable>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Configure your AI routing preferences
          </Text>
        </View>

        {/* Inference Mode Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inference Mode</Text>

          <SettingRow
            label="Local-First Inference"
            description="Process requests on your device when possible"
            type="switch"
            value={useLocalInference}
            onChange={setUseLocalInference}
          />

          <SettingRow
            label="Compute Threshold"
            description="Max complexity for local processing"
            type="slider"
            value={computeThreshold}
            onChange={setComputeThreshold}
            sliderProps={{ min: 0, max: 100, step: 5 }}
          />
        </View>

        {/* Routing Rules Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Routing Rules</Text>

          <SettingRow
            label="Route Greetings Locally"
            description="Process hello/hi/welcome locally"
            type="switch"
            value={routeGreetingsLocally}
            onChange={setRouteGreetingsLocally}
          />

          <SettingRow
            label="Route Thanks Locally"
            description="Process thank you messages locally"
            type="switch"
            value={routeThanksLocally}
            onChange={setRouteThanksLocally}
          />

          <SettingRow
            label="Route Grammar Fixes Locally"
            description="Process grammar corrections locally"
            type="switch"
            value={routeGrammarLocally}
            onChange={setRouteGrammarLocally}
          />

          <SettingRow
            label="Always Cloud for Long Prompts"
            description="Route prompts over 500 chars to cloud"
            type="switch"
            value={alwaysCloudLongPrompts}
            onChange={setAlwaysCloudLongPrompts}
          />
        </View>

        {/* Diagnostics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diagnostics</Text>
          <Text style={styles.diagnosticsSubtitle}>
            Last 5 routing decisions
          </Text>

          {lastDecisions.length === 0 ? (
            <View style={styles.emptyDiagnostics}>
              <MaterialCommunityIcons
                name="information-outline"
                size={24}
                color={theme.colors.textTertiary}
              />
              <Text style={styles.emptyText}>
                No routing decisions yet
              </Text>
            </View>
          ) : (
            lastDecisions.map((decision, index) => (
              <View key={decision.id}>
                <View style={styles.diagnosticItem}>
                  <View style={styles.diagnosticLeft}>
                    <View
                      style={[
                        styles.decisionBadge,
                        {
                          backgroundColor:
                            decision.decision === 'local'
                              ? theme.colors.primary
                              : theme.colors.warning,
                        },
                      ]}
                    >
                      <Text style={styles.decisionBadgeText}>
                        {decision.decision === 'local' ? 'LOCAL' : 'CLOUD'}
                      </Text>
                    </View>
                    <View style={styles.diagnosticContent}>
                      <Text style={styles.diagnosticReason}>
                        {decision.reason}
                      </Text>
                      <Text style={styles.diagnosticInput} numberOfLines={1}>
                        {decision.input}
                      </Text>
                    </View>
                  </View>
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={16}
                    color={theme.colors.success}
                  />
                </View>
                {index < lastDecisions.length - 1 && (
                  <View style={styles.diagnosticDivider} />
                )}
              </View>
            ))
          )}
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.aboutContainer}>
            <View style={styles.aboutRow}>
              <Text style={styles.aboutLabel}>Version</Text>
              <Text style={styles.aboutValue}>1.0.0</Text>
            </View>
            <View style={styles.aboutDivider} />
            <View style={styles.aboutRow}>
              <Text style={styles.aboutLabel}>Build</Text>
              <Text style={styles.aboutValue}>2026.01</Text>
            </View>
          </View>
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
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.titleMedium,
    color: theme.colors.primary,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
  },
  diagnosticsSubtitle: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  emptyDiagnostics: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
    ...theme.elevation.sm,
  },
  emptyText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.md,
  },
  diagnosticItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.elevation.sm,
  },
  diagnosticLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  decisionBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.sm,
    marginRight: theme.spacing.md,
  },
  decisionBadgeText: {
    ...theme.typography.labelSmall,
    color: theme.colors.surface,
    fontWeight: '700',
  },
  diagnosticContent: {
    flex: 1,
  },
  diagnosticReason: {
    ...theme.typography.bodySmall,
    color: theme.colors.textPrimary,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  diagnosticInput: {
    ...theme.typography.bodySmall,
    color: theme.colors.textTertiary,
  },
  diagnosticDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.sm,
  },
  aboutContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    ...theme.elevation.sm,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  aboutLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textSecondary,
  },
  aboutValue: {
    ...theme.typography.titleSmall,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  aboutDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
});
