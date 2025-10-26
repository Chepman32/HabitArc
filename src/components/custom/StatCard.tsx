/**
 * Custom Component 1.2 - StatCard
 * Statistical display card with animations
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@/theme';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: string;
  icon?: string;
}

/**
 * Component 1.2 Implementation
 * Props: boolean, enum, enum, imageUri, number, opacity, number, opacity
 * Gestures: fling, fling, tap, hover
 */
export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  color,
  icon,
}) => {
  const theme = useTheme();
  const t = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: 1 + 0.06 * t.value}, {translateY: -8 * t.value}],
    opacity: 0.75 + 0.25 * t.value,
  }));

  const tap = Gesture.Tap()
    .onBegin(() => {
      t.value = withSpring(1, {stiffness: 240, damping: 18});
    })
    .onFinalize(() => {
      t.value = withTiming(0, {
        duration: 260,
        easing: Easing.out(Easing.cubic),
      });
    });

  return (
    <GestureDetector gesture={tap}>
      <Animated.View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.lg,
          },
          theme.shadows.md,
          animatedStyle,
        ]}>
        <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary}]}>
          {title}
        </Text>
        <Text
          style={[
            theme.typography.displayMedium,
            {color: color || theme.colors.text, marginTop: 8},
          ]}>
          {value}
        </Text>
        {subtitle && (
          <Text
            style={[
              theme.typography.bodySmall,
              {color: theme.colors.textTertiary, marginTop: 4},
            ]}>
            {subtitle}
          </Text>
        )}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    minHeight: 120,
    justifyContent: 'center',
  },
});
