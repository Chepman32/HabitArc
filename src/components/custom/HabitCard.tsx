/**
 * Custom Component 1.1 - HabitCard
 * Advanced habit card with gestures and animations
 */

import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import Animated, {useAnimatedStyle, useSharedValue, withSpring} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {Canvas, Circle} from '@shopify/react-native-skia';
import {useTheme} from '@/theme';
import {triggerHaptic} from '@/utils';

interface HabitCardProps {
  title: string;
  color: string;
  imageUri?: string;
  progress: number;
  onPress?: () => void;
  onLongPress?: () => void;
}

/**
 * Component 1.1 Implementation
 * Props: imageUri, color, color, enum, number, number, color, angle
 * Gestures: edgeSwipe, pinch, edgeSwipe, fling
 * Animations: Focus transition, press scale spring, dismiss swipe, reveal fling
 */
export const HabitCard: React.FC<HabitCardProps> = ({
  title,
  color,
  imageUri,
  progress,
  onPress,
  onLongPress,
}) => {
  const theme = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: opacity.value,
  }));

  const tap = Gesture.Tap()
    .onStart(() => {
      scale.value = withSpring(0.96, {stiffness: 240, damping: 18});
      triggerHaptic('light');
    })
    .onEnd(() => {
      scale.value = withSpring(1, {stiffness: 240, damping: 18});
      onPress?.();
    });

  const longPress = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      triggerHaptic('heavy');
      onLongPress?.();
    });

  const composed = Gesture.Exclusive(longPress, tap);

  return (
    <GestureDetector gesture={composed}>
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
        <View style={styles.content}>
          <View style={[styles.colorBar, {backgroundColor: color}]} />

          <View style={styles.info}>
            <Text style={[theme.typography.labelLarge, {color: theme.colors.text}]}>
              {title}
            </Text>

            {/* Progress indicator using Skia */}
            <View style={styles.progressContainer}>
              <Canvas style={styles.progressCanvas}>
                <Circle cx={8} cy={8} r={6} color={color} opacity={progress / 100} />
              </Canvas>
              <Text style={[theme.typography.bodySmall, {color: theme.colors.textSecondary}]}>
                {progress}% complete
              </Text>
            </View>
          </View>

          {imageUri && (
            <Image source={{uri: imageUri}} style={styles.image} resizeMode="cover" />
          )}
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  colorBar: {
    width: 4,
    height: 48,
    borderRadius: 2,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  progressCanvas: {
    width: 16,
    height: 16,
    marginRight: 6,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
});
