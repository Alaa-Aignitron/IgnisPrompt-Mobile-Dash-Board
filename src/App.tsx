import React, { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { RootNavigator } from './navigation/RootNavigator';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch(() => {
  // Catching any errors here since SplashScreen.preventAutoHideAsync() may fail if SplashScreen is already hidden
});

export default function App() {
  useEffect(() => {
    // Hide the splash screen after app loads
    const hideSplash = async () => {
      try {
        await SplashScreen.hideAsync();
      } catch (error) {
        console.warn('Error hiding splash screen:', error);
      }
    };

    // Simulate some loading time
    const timer = setTimeout(() => {
      hideSplash();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return <RootNavigator />;
}
