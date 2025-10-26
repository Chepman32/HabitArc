/**
 * Onboarding Screen
 * First-time user experience
 */

import React, {useState} from 'react';
import {View, Text, StyleSheet, SafeAreaView, Dimensions} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@/theme';
import {Button} from '@/components/base';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width} = Dimensions.get('window');

interface OnboardingProps {
  onComplete: () => void;
}

const ONBOARDING_KEY = '@HabitArc:OnboardingComplete';

const slides = [
  {
    title: 'Welcome to HabitArc',
    description: 'Build better habits with beautiful tracking and powerful analytics',
    emoji: '🎯',
  },
  {
    title: 'Track Your Progress',
    description: 'See your streaks grow and celebrate your achievements',
    emoji: '📈',
  },
  {
    title: '100% Offline',
    description: 'Your data stays on your device. Privacy-first, always.',
    emoji: '🔒',
  },
];

export const OnboardingScreen: React.FC<OnboardingProps> = ({onComplete}) => {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
      translateX.value = withSpring(-(currentIndex + 1) * width);
    } else {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      onComplete();
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    onComplete();
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.slides}>
        <Animated.View style={[styles.slidesContainer, animatedStyle]}>
          {slides.map((slide, index) => (
            <View key={index} style={[styles.slide, {width}]}>
              <Text style={styles.emoji}>{slide.emoji}</Text>
              <Text style={[theme.typography.displayMedium, {color: theme.colors.text}]}>
                {slide.title}
              </Text>
              <Text
                style={[
                  theme.typography.bodyLarge,
                  {color: theme.colors.textSecondary, textAlign: 'center', marginTop: 16},
                ]}>
                {slide.description}
              </Text>
            </View>
          ))}
        </Animated.View>
      </View>

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === currentIndex ? theme.colors.primary : theme.colors.border,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        {currentIndex < slides.length - 1 && (
          <Button title="Skip" onPress={handleSkip} variant="ghost" />
        )}
        <View style={{flex: 1}} />
        <Button
          title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          variant="primary"
          size="large"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slides: {
    flex: 1,
    justifyContent: 'center',
  },
  slidesContainer: {
    flexDirection: 'row',
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 12,
  },
});

export const checkOnboardingComplete = async (): Promise<boolean> => {
  const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
  return completed === 'true';
};
