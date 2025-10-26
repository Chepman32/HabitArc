/**
 * Pressable Spring Component
 * Implements Motion Specification 1-1 to 1-10
 * Spring-based press animation with scale and elevation
 */

import React from 'react';
import {ViewStyle} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {triggerHaptic} from '@/utils';

interface PressableSpringProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: ViewStyle;
  scaleAmount?: number;
  elevationAmount?: number;
  disabled?: boolean;
}

/**
 * Motion Specification Implementation
 * Trigger: user gesture
 * Duration: 220–360ms (eased); spring stiffness 180–320, damping 14–22
 * Animation: scale + translateY + opacity for depth illusion
 */
export const PressableSpring: React.FC<PressableSpringProps> = ({
  children,
  onPress,
  onLongPress,
  style,
  scaleAmount = 0.06,
  elevationAmount = 8,
  disabled = false,
}) => {
  const t = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {scale: 1 + scaleAmount * t.value},
      {translateY: -elevationAmount * t.value},
    ],
    opacity: 0.75 + 0.25 * t.value,
  }));

  const tap = Gesture.Tap()
    .enabled(!disabled)
    .onBegin(() => {
      'worklet';
      t.value = withSpring(1, {stiffness: 240, damping: 18});
    })
    .onFinalize(() => {
      'worklet';
      t.value = withTiming(0, {
        duration: 260,
        easing: Easing.out(Easing.cubic),
      });
    })
    .onEnd(() => {
      if (onPress) {
        triggerHaptic('medium');
        onPress();
      }
    });

  const longPress = Gesture.LongPress()
    .enabled(!disabled && !!onLongPress)
    .minDuration(500)
    .onStart(() => {
      if (onLongPress) {
        triggerHaptic('heavy');
        onLongPress();
      }
    });

  const gesture = Gesture.Exclusive(longPress, tap);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
    </GestureDetector>
  );
};
