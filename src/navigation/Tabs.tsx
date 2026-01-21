import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme/theme';
import DashboardScreen from '../screens/DashboardScreen';
import ImpactScreen from '../screens/ImpactScreen';
import RewardsScreen from '../screens/RewardsScreen';
import SettingsScreen from '../screens/SettingsScreen';

export const Tabs = createBottomTabNavigator({
  screenOptions: {
    headerShown: false,
    tabBarActiveTintColor: theme.colors.primary,
    tabBarInactiveTintColor: theme.colors.textTertiary,
    tabBarStyle: {
      backgroundColor: theme.colors.surface,
      borderTopColor: theme.colors.border,
      borderTopWidth: 1,
      paddingBottom: 8,
      paddingTop: 8,
      height: 64,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
      marginTop: 4,
    },
    tabBarIconStyle: {
      marginBottom: -4,
    },
  },
  screens: {
    Dashboard: {
      screen: DashboardScreen,
      options: {
        tabBarLabel: 'Dashboard',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons
            name="home-outline"
            size={size}
            color={color}
          />
        ),
      },
    },
    Impact: {
      screen: ImpactScreen,
      options: {
        tabBarLabel: 'Impact Hub',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons
            name="chart-line"
            size={size}
            color={color}
          />
        ),
      },
    },
    Rewards: {
      screen: RewardsScreen,
      options: {
        tabBarLabel: 'Rewards',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons
            name="medal-outline"
            size={size}
            color={color}
          />
        ),
      },
    },
    Settings: {
      screen: SettingsScreen,
      options: {
        tabBarLabel: 'Settings',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <MaterialCommunityIcons
            name="cog-outline"
            size={size}
            color={color}
          />
        ),
      },
    },
  },
});
