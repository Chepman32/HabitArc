/**
 * Haptic Feedback Utilities
 */

import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import {useAppStore} from '@/store';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' = 'light') => {
  const {hapticsEnabled} = useAppStore.getState();

  if (!hapticsEnabled) return;

  const typeMap: Record<typeof type, string> = {
    light: 'impactLight',
    medium: 'impactMedium',
    heavy: 'impactHeavy',
    success: 'notificationSuccess',
    warning: 'notificationWarning',
    error: 'notificationError',
  };

  ReactNativeHapticFeedback.trigger(typeMap[type] as any, options);
};

export const selectionHaptic = () => {
  const {hapticsEnabled} = useAppStore.getState();
  if (hapticsEnabled) {
    ReactNativeHapticFeedback.trigger('selection', options);
  }
};

export const impactHaptic = (style: 'light' | 'medium' | 'heavy' = 'medium') => {
  triggerHaptic(style);
};

export const notificationHaptic = (type: 'success' | 'warning' | 'error' = 'success') => {
  triggerHaptic(type);
};
