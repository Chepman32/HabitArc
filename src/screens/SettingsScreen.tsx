/**
 * Settings Screen
 * App configuration and preferences
 */

import React from 'react';
import {View, Text, StyleSheet, ScrollView, SafeAreaView, Switch, TouchableOpacity} from 'react-native';
import {useTheme} from '@/theme';
import {useAppStore} from '@/store';
import {Card} from '@/components/base';
import iapService from '@/services/iapService';

export const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const {
    notificationsEnabled,
    soundEnabled,
    hapticsEnabled,
    isPro,
    toggleNotifications,
    toggleSound,
    toggleHaptics,
  } = useAppStore();

  const handleUpgradeToPro = async () => {
    const success = await iapService.purchaseProduct('habitarc_pro');
    if (success) {
      console.log('Upgraded to Pro!');
    }
  };

  const handleRestorePurchases = async () => {
    await iapService.restorePurchases();
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <Text style={[theme.typography.displayMedium, {color: theme.colors.text}]}>
          Settings
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!isPro && (
          <Card style={styles.proCard}>
            <Text style={[theme.typography.headingMedium, {color: theme.colors.text, marginBottom: 8}]}>
              Upgrade to Pro
            </Text>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary, marginBottom: 16}]}>
              Unlock unlimited habits, advanced analytics, custom themes, and more!
            </Text>
            <TouchableOpacity
              onPress={handleUpgradeToPro}
              style={[
                styles.proButton,
                {backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md},
              ]}>
              <Text style={[theme.typography.labelLarge, {color: '#FFFFFF'}]}>
                Upgrade for $4.99
              </Text>
            </TouchableOpacity>
          </Card>
        )}

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 12}]}>
            Notifications
          </Text>

          <Card style={styles.settingRow}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Enable Reminders
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
              trackColor={{false: theme.colors.border, true: theme.colors.primary}}
              thumbColor="#FFFFFF"
            />
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 12}]}>
            Feedback
          </Text>

          <Card style={styles.settingRow}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Sound Effects
            </Text>
            <Switch
              value={soundEnabled}
              onValueChange={toggleSound}
              trackColor={{false: theme.colors.border, true: theme.colors.primary}}
              thumbColor="#FFFFFF"
            />
          </Card>

          <Card style={[styles.settingRow, {marginTop: 8}]}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Haptic Feedback
            </Text>
            <Switch
              value={hapticsEnabled}
              onValueChange={toggleHaptics}
              trackColor={{false: theme.colors.border, true: theme.colors.primary}}
              thumbColor="#FFFFFF"
            />
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 12}]}>
            About
          </Text>

          <Card style={styles.settingRow}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Version
            </Text>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
              1.0.0
            </Text>
          </Card>

          {isPro && (
            <Card style={[styles.settingRow, {marginTop: 8}]}>
              <Text style={[theme.typography.bodyLarge, {color: theme.colors.success, flex: 1}]}>
                ✓ Pro Member
              </Text>
            </Card>
          )}

          <TouchableOpacity onPress={handleRestorePurchases}>
            <Card style={[styles.settingRow, {marginTop: 8}]}>
              <Text style={[theme.typography.bodyLarge, {color: theme.colors.primary}]}>
                Restore Purchases
              </Text>
            </Card>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  proCard: {
    marginBottom: 24,
    backgroundColor: '#F0F7FF',
  },
  proButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
});
