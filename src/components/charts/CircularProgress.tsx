/**
 * Circular Progress Component
 * Skia-based circular progress indicator
 */

import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Canvas, Path, Skia} from '@shopify/react-native-skia';
import {useSharedValue, withTiming, Easing} from 'react-native-reanimated';
import {useTheme} from '@/theme';

interface CircularProgressProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
  showPercentage?: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  progress,
  size = 120,
  strokeWidth = 12,
  color,
  showPercentage = true,
}) => {
  const theme = useTheme();
  const progressColor = color || theme.colors.primary;
  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withTiming(progress, {
      duration: 1000,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressValue = Math.min(Math.max(progress, 0), 100);
  const strokeDashoffset = circumference - (progressValue / 100) * circumference;

  // Create circular path
  const path = Skia.Path.Make();
  path.addCircle(center, center, radius);

  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <Canvas style={{width: size, height: size}}>
        {/* Background circle */}
        <Path
          path={path}
          color={theme.colors.surfaceVariant}
          style="stroke"
          strokeWidth={strokeWidth}
          strokeCap="round"
        />

        {/* Progress circle */}
        <Path
          path={path}
          color={progressColor}
          style="stroke"
          strokeWidth={strokeWidth}
          strokeCap="round"
          start={0}
          end={progressValue / 100}
        />
      </Canvas>

      {showPercentage && (
        <View style={styles.percentageContainer}>
          <Text style={[theme.typography.headingLarge, {color: theme.colors.text}]}>
            {Math.round(progressValue)}%
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
