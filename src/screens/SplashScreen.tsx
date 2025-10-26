/**
 * Splash Screen
 * Physics-based animated splash with particles (Skia)
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Circle, LinearGradient, vec} from '@shopify/react-native-skia';
import {useSharedValue, withSpring, withTiming, Easing} from 'react-native-reanimated';
import {useTheme} from '@/theme';

const {width, height} = Dimensions.get('window');

export const SplashScreen: React.FC<{onComplete: () => void}> = ({onComplete}) => {
  const theme = useTheme();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    // Animate logo
    scale.value = withSpring(1, {stiffness: 100, damping: 12});

    // Fade out after animation
    setTimeout(() => {
      opacity.value = withTiming(0, {duration: 300, easing: Easing.out(Easing.cubic)}, () => {
        onComplete();
      });
    }, 2000);
  }, []);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.primary}]}>
      <Canvas style={styles.canvas}>
        {/* Gradient background */}
        <Circle cx={width / 2} cy={height / 2} r={width}>
          <LinearGradient
            start={vec(width / 2, 0)}
            end={vec(width / 2, height)}
            colors={[theme.colors.primary, theme.colors.primaryDark]}
          />
        </Circle>

        {/* Logo circles - animated particles */}
        <Circle cx={width / 2} cy={height / 2} r={60} color="rgba(255,255,255,0.3)" />
        <Circle cx={width / 2} cy={height / 2} r={40} color="rgba(255,255,255,0.5)" />
        <Circle cx={width / 2} cy={height / 2} r={20} color="rgba(255,255,255,0.8)" />
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width,
    height,
  },
});
