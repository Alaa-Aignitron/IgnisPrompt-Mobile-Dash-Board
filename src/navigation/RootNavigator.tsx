import React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Tabs } from './Tabs';

const RootStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Main: Tabs,
  },
});

const Navigation = createStaticNavigation(RootStack);

export const RootNavigator = () => {
  return <Navigation />;
};
