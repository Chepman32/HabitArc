/**
 * HabitArc - Main App Component
 * Production-ready offline habit tracker
 */

import React, {useEffect, useState} from 'react';
import {StatusBar, ActivityIndicator, View, StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AppNavigator} from '@/navigation';
import {useAppStore} from '@/store';
import {useTheme} from '@/theme';
import notificationService from '@/services/notificationService';
import iapService from '@/services/iapService';

const App: React.FC = () => {
  const theme = useTheme();
  const {initialize, initialized} = useAppStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize app settings
      await initialize();

      // Initialize services
      await Promise.all([
        notificationService.initialize(),
        iapService.initialize(),
      ]);

      setLoading(false);
    } catch (error) {
      console.error('App initialization error:', error);
      setLoading(false);
    }
  };

  if (loading || !initialized) {
    return (
      <View style={[styles.loadingContainer, {backgroundColor: theme.colors.background}]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={theme.colors.background}
        />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
