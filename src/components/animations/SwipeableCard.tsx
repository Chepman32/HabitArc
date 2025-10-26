/**
 * Swipeable Card Component
 * Card with swipe-to-delete/archive gesture
 */

import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  leftAction?: {
    label: string;
    color: string;
  };
  rightAction?: {
    label: string;
    color: string;
  };
}

export const SwipeableCard: React.FC<SwipeableCardProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  leftAction = {label: 'Archive', color: '#FFB84D'},
  rightAction = {label: 'Delete', color: '#FF6B6B'},
}) => {
  const theme = useTheme();
  const translateX = useSharedValue(0);
  const itemHeight = useSharedValue(100);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  const leftActionStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 0 ? Math.min(translateX.value / SWIPE_THRESHOLD, 1) : 0,
  }));

  const rightActionStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < 0 ? Math.min(-translateX.value / SWIPE_THRESHOLD, 1) : 0,
  }));

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onUpdate(event => {
      translateX.value = event.translationX;
    })
    .onEnd(event => {
      if (event.translationX > SWIPE_THRESHOLD && onSwipeRight) {
        translateX.value = withTiming(SCREEN_WIDTH, {duration: 200}, () => {
          runOnJS(onSwipeRight)();
        });
      } else if (event.translationX < -SWIPE_THRESHOLD && onSwipeLeft) {
        translateX.value = withTiming(-SCREEN_WIDTH, {duration: 200}, () => {
          runOnJS(onSwipeLeft)();
        });
      } else {
        translateX.value = withSpring(0, {stiffness: 300, damping: 25});
      }
    });

  return (
    <View style={styles.container}>
      {/* Left Action */}
      {onSwipeRight && (
        <Animated.View
          style={[
            styles.actionContainer,
            styles.leftAction,
            {backgroundColor: leftAction.color},
            leftActionStyle,
          ]}>
          <Text style={styles.actionText}>{leftAction.label}</Text>
        </Animated.View>
      )}

      {/* Right Action */}
      {onSwipeLeft && (
        <Animated.View
          style={[
            styles.actionContainer,
            styles.rightAction,
            {backgroundColor: rightAction.color},
            rightActionStyle,
          ]}>
          <Text style={styles.actionText}>{rightAction.label}</Text>
        </Animated.View>
      )}

      {/* Card Content */}
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.card, animatedStyle]}>{children}</Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginBottom: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    zIndex: 10,
  },
  actionContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  leftAction: {
    left: 0,
    right: 0,
    alignItems: 'flex-start',
  },
  rightAction: {
    left: 0,
    right: 0,
    alignItems: 'flex-end',
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
