/**
 * Card Component
 * Base card with elevation and gestures
 */

import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import Animated, {useAnimatedStyle, useSharedValue, withSpring} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@/theme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: ViewStyle;
  elevation?: 'sm' | 'md' | 'lg' | 'xl';
  padding?: number;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  onLongPress,
  style,
  elevation = 'md',
  padding,
  testID,
}) => {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const tap = Gesture.Tap()
    .enabled(!!onPress)
    .onStart(() => {
      scale.value = withSpring(0.98, {stiffness: 300, damping: 15});
    })
    .onEnd(() => {
      scale.value = withSpring(1, {stiffness: 300, damping: 15});
      onPress?.();
    });

  const longPress = Gesture.LongPress()
    .enabled(!!onLongPress)
    .minDuration(500)
    .onStart(() => {
      onLongPress?.();
    });

  const composed = Gesture.Exclusive(longPress, tap);

  return (
    <GestureDetector gesture={composed}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.lg,
            padding: padding ?? theme.spacing.md,
          },
          theme.shadows[elevation],
          animatedStyle,
          style,
        ]}
        testID={testID}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});
