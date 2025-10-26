/**
 * App Store - Zustand
 * Global app state management
 */

import {create} from 'zustand';
import {AppSettings} from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppStore extends AppSettings {
  initialized: boolean;

  // Actions
  initialize: () => Promise<void>;
  setTheme: (theme: 'light' | 'dark' | 'auto') => Promise<void>;
  toggleNotifications: () => Promise<void>;
  toggleSound: () => Promise<void>;
  toggleHaptics: () => Promise<void>;
  setWeekStart: (day: number) => Promise<void>;
  setPro: (isPro: boolean) => Promise<void>;
  loadSettings: () => Promise<void>;
  saveSettings: () => Promise<void>;
}

const STORAGE_KEY = '@HabitArc:Settings';

const defaultSettings: AppSettings = {
  theme: 'auto',
  notificationsEnabled: true,
  soundEnabled: true,
  hapticsEnabled: true,
  weekStartsOn: 0,
  isPro: false,
};

export const useAppStore = create<AppStore>((set, get) => ({
  ...defaultSettings,
  initialized: false,

  initialize: async () => {
    await get().loadSettings();
    set({initialized: true});
  },

  setTheme: async theme => {
    set({theme});
    await get().saveSettings();
  },

  toggleNotifications: async () => {
    set(state => ({notificationsEnabled: !state.notificationsEnabled}));
    await get().saveSettings();
  },

  toggleSound: async () => {
    set(state => ({soundEnabled: !state.soundEnabled}));
    await get().saveSettings();
  },

  toggleHaptics: async () => {
    set(state => ({hapticsEnabled: !state.hapticsEnabled}));
    await get().saveSettings();
  },

  setWeekStart: async day => {
    set({weekStartsOn: day});
    await get().saveSettings();
  },

  setPro: async isPro => {
    set({isPro});
    await get().saveSettings();
  },

  loadSettings: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const settings = JSON.parse(stored);
        set({...settings});
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  },

  saveSettings: async () => {
    try {
      const {initialized, loadSettings, saveSettings, ...settings} = get();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  },
}));
