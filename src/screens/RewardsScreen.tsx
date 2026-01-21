import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { BadgeTile } from '../components/BadgeTile';
import { BadgeModal, BadgeData } from '../components/BadgeModal';
import { theme } from '../theme/theme';
import { useAppStore } from '../store/appStore';
import { formatNumber } from '../utils/format';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - theme.spacing.lg * 2 - theme.spacing.md) / 2;

export default function RewardsScreen() {
  const [selectedBadge, setSelectedBadge] = useState<BadgeData | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const { badges, localRequestCount, totalCo2Saved } = useAppStore();

  const unlockedCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges],
  );

  const levelProgress = useMemo(() => {
    return Math.min((unlockedCount / 5) * 100, 100);
  }, [unlockedCount]);

  const handleBadgePress = (badge: typeof badges[0]) => {
    const badgeData: BadgeData = {
      id: badge.id,
      name: badge.name,
      tier: badge.tier,
      whatItIs: badge.whatItIs,
      whyYouGotIt: badge.whyYouGotIt,
      nextStep: badge.nextStep,
      imagePath: badge.imagePath,
      progress: badge.progress,
      target: badge.target,
      unlocked: badge.unlocked,
      co2Saved: badge.co2Saved,
    };
    setSelectedBadge(badgeData);
    setModalVisible(true);
  };

  return (
    <Screen scrollable={false}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Rewards & Badges</Text>
          <Text style={styles.subtitle}>
            Unlock achievement tiers
          </Text>
        </View>

        {/* Level Card */}
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <View>
              <Text style={styles.levelLabel}>Level</Text>
              <Text style={styles.levelValue}>
                {Math.floor((unlockedCount / 20) * 5) + 1}
              </Text>
            </View>
            <View>
              <MaterialCommunityIcons
                name="medal"
                size={40}
                color={theme.colors.primary}
              />
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${levelProgress}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {unlockedCount} of 5 badges this tier
            </Text>
          </View>
        </View>

        {/* Badge Grid */}
        <Text style={styles.badgesTitle}>All Badges</Text>
        <FlatList
          data={badges}
          renderItem={({ item }) => (
            <BadgeTile
              name={item.name}
              imagePath={item.imagePath}
              unlocked={item.unlocked}
              progress={item.progress}
              target={item.target}
              onPress={() => handleBadgePress(item)}
              style={{ width: ITEM_WIDTH, marginBottom: theme.spacing.md }}
            />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          contentContainerStyle={styles.gridContent}
        />

        <View style={{ height: theme.spacing.lg }} />
      </SafeAreaView>

      {/* Badge Modal */}
      <BadgeModal
        visible={modalVisible}
        badge={selectedBadge}
        onClose={() => setModalVisible(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.lg,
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
  levelCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    ...theme.elevation.md,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
  },
  levelLabel: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  levelValue: {
    ...theme.typography.displaySmall,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  progressSection: {
    marginTop: theme.spacing.md,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.full,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.full,
  },
  progressText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textTertiary,
    textAlign: 'center',
  },
  badgesTitle: {
    ...theme.typography.titleMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
  },
  gridContent: {
    paddingBottom: theme.spacing.lg,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
});
