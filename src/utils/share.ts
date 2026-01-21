import { Share } from 'react-native';
import { shareAsync } from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { formatCo2 } from './format';
import type { BadgeData } from '../components/BadgeModal';

export const shareBadgeAchievement = async (badge: BadgeData): Promise<void> => {
  const co2Text = badge.co2Saved
    ? ` I've saved ${formatCo2(badge.co2Saved)}`
    : '';

  const shareText = `I just earned the "${badge.name}" badge on IgnisPrompt!${co2Text} by keeping my AI chats local. #SustainableAI #IgnisPrompt`;

  try {
    // Try using the native Share API first (works on all platforms)
    await Share.share({
      message: shareText,
      title: `IgnisPrompt - ${badge.name}`,
      url: 'https://ignisprompt.app',
    });
  } catch (error) {
    console.error('Share error:', error);
    throw error;
  }
};

export const shareAppRecommendation = async (
  co2Saved: number,
  localCount: number,
): Promise<void> => {
  const shareText = `I'm using IgnisPrompt to run AI locally and reduce my carbon footprint. I've saved ${formatCo2(co2Saved)} of CO₂ so far with ${localCount} local inference requests. Download IgnisPrompt and join the sustainable AI movement! #SustainableAI #IgnisPrompt`;

  try {
    await Share.share({
      message: shareText,
      title: 'IgnisPrompt - Sustainable AI',
      url: 'https://ignisprompt.app',
    });
  } catch (error) {
    console.error('Share error:', error);
    throw error;
  }
};

export const copyToClipboard = async (text: string): Promise<void> => {
  // Note: React Native doesn't have native clipboard support
  // This would need @react-native-clipboard/clipboard package
  // For now, we'll just log it
  console.log('Copy to clipboard:', text);
};
