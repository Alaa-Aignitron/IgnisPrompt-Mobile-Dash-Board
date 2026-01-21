import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme/theme';
import { shareBadgeAchievement } from '../utils/share';

export interface BadgeData {
  id: string;
  name: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  whatItIs: string;
  whyYouGotIt: string;
  nextStep: string;
  imagePath: string;
  progress: number;
  target: number;
  unlocked: boolean;
  co2Saved?: number;
}

interface BadgeModalProps {
  visible: boolean;
  badge: BadgeData | null;
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({
  visible,
  badge,
  onClose,
}) => {
  const [sharing, setSharing] = useState(false);

  if (!badge) return null;

  const handleShare = async () => {
    setSharing(true);
    try {
      await shareBadgeAchievement(badge);
    } catch (error) {
      Alert.alert('Share Error', 'Failed to share badge achievement');
      console.error(error);
    } finally {
      setSharing(false);
    }
  };

  const tierColors: Record<string, string> = {
    bronze: '#CD7F32',
    silver: '#C0C0C0',
    gold: '#FFD700',
    platinum: '#E5E4E2',
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <MaterialCommunityIcons
                name="close"
                size={24}
                color={theme.colors.textPrimary}
              />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Badge Image */}
            <View style={styles.imageSection}>
              <View
                style={[
                  styles.badgeImageContainer,
                  { borderColor: tierColors[badge.tier] },
                ]}
              >
                <MaterialCommunityIcons
                  name="medal"
                  size={80}
                  color={tierColors[badge.tier]}
                />
              </View>
              <View
                style={[
                  styles.tierBadge,
                  { backgroundColor: tierColors[badge.tier] },
                ]}
              >
                <Text style={styles.tierText}>
                  {badge.tier.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Badge Name */}
            <Text style={styles.badgeName}>{badge.name}</Text>

            {/* What It Is */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What It Is</Text>
              <Text style={styles.sectionContent}>{badge.whatItIs}</Text>
            </View>

            {/* Why You Got It */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Why You Got It</Text>
              <Text style={styles.sectionContent}>{badge.whyYouGotIt}</Text>
            </View>

            {/* Environmental Impact */}
            {badge.co2Saved !== undefined && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Your Impact</Text>
                <View style={styles.impactContainer}>
                  <View style={styles.impactItem}>
                    <MaterialCommunityIcons
                      name="leaf"
                      size={20}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.impactText}>
                      {badge.co2Saved.toFixed(2)}g CO₂ Saved
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Next Step */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Next Step</Text>
              <Text style={styles.sectionContent}>{badge.nextStep}</Text>
            </View>

            {/* Share Button */}
            <Pressable
              onPress={handleShare}
              disabled={sharing}
              style={[styles.shareButton, sharing && styles.shareButtonDisabled]}
            >
              {sharing ? (
                <ActivityIndicator color={theme.colors.surface} />
              ) : (
                <>
                  <MaterialCommunityIcons
                    name="share-variant"
                    size={20}
                    color={theme.colors.surface}
                  />
                  <Text style={styles.shareButtonText}>
                    Share Achievement
                  </Text>
                </>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.radius.xxl,
    borderTopRightRadius: theme.radius.xxl,
    maxHeight: '90%',
    paddingTop: theme.spacing.lg,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  badgeImageContainer: {
    width: 140,
    height: 140,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    ...theme.elevation.lg,
  },
  tierBadge: {
    marginTop: -theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.full,
  },
  tierText: {
    ...theme.typography.labelSmall,
    color: theme.colors.surface,
    fontWeight: '700',
  },
  badgeName: {
    ...theme.typography.displaySmall,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
    fontWeight: '700',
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
  sectionContent: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textPrimary,
    lineHeight: 24,
  },
  impactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  impactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    ...theme.elevation.sm,
  },
  impactText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textPrimary,
    marginLeft: theme.spacing.sm,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    ...theme.elevation.md,
  },
  shareButtonDisabled: {
    opacity: 0.6,
  },
  shareButtonText: {
    ...theme.typography.titleMedium,
    color: theme.colors.surface,
    marginLeft: theme.spacing.md,
    fontWeight: '600',
  },
});
