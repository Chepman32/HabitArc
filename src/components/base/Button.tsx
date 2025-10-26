/**
 * Button Component
 * Reanimated + Gesture Handler button with haptic feedback
 */

import React from 'react';
import {Text, Pressable, ViewStyle, TextStyle, StyleSheet} from 'react-native';
import Animated, {useAnimatedStyle, useSharedValue, withSpring, withTiming, Easing} from 'react-native-reanimated';
import {useTheme} from '@/theme';
import {triggerHaptic} from '@/utils';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  icon,
  style,
  testID,
}) => {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, {stiffness: 300, damping: 15});
    triggerHaptic('light');
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {stiffness: 300, damping: 15});
  };

  const handlePress = () => {
    if (!disabled) {
      triggerHaptic('medium');
      onPress();
    }
  };

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      paddingHorizontal: size === 'small' ? theme.spacing.md : size === 'large' ? theme.spacing.xl : theme.spacing.lg,
      paddingVertical: size === 'small' ? theme.spacing.sm : size === 'large' ? theme.spacing.md : theme.spacing.sm + 2,
      opacity: disabled ? 0.5 : 1,
    };

    if (fullWidth) {
      baseStyle.width = '100%';
    }

    switch (variant) {
      case 'primary':
        return {...baseStyle, backgroundColor: theme.colors.primary};
      case 'secondary':
        return {...baseStyle, backgroundColor: theme.colors.surfaceVariant};
      case 'outline':
        return {...baseStyle, borderWidth: 1.5, borderColor: theme.colors.border, backgroundColor: 'transparent'};
      case 'ghost':
        return {...baseStyle, backgroundColor: 'transparent'};
      default:
        return baseStyle;
    }
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      ...theme.typography.labelMedium,
      fontWeight: theme.fontWeight.semibold,
    };

    switch (variant) {
      case 'primary':
        return {...baseStyle, color: '#FFFFFF'};
      case 'secondary':
      case 'outline':
      case 'ghost':
        return {...baseStyle, color: theme.colors.text};
      default:
        return baseStyle;
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[animatedStyle, getButtonStyle(), style]}
      testID={testID}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{disabled}}>
      {icon && <>{icon}</>}
      <Text style={[getTextStyle(), icon && {marginLeft: theme.spacing.sm}]}>{title}</Text>
    </AnimatedPressable>
  );
};
