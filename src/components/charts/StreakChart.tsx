/**
 * Streak Chart Component
 * Skia-based visualization for habit streaks
 */

import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Path, Skia, LinearGradient, vec} from '@shopify/react-native-skia';
import {useTheme} from '@/theme';

interface StreakChartProps {
  data: number[]; // Array of completion counts per day
  color?: string;
  height?: number;
}

export const StreakChart: React.FC<StreakChartProps> = ({
  data,
  color,
  height = 120,
}) => {
  const theme = useTheme();
  const width = Dimensions.get('window').width - 32;
  const chartColor = color || theme.colors.primary;

  if (data.length === 0) return null;

  // Calculate path
  const maxValue = Math.max(...data, 1);
  const stepX = width / (data.length - 1 || 1);
  const stepY = (height - 20) / maxValue;

  const path = Skia.Path.Make();
  data.forEach((value, index) => {
    const x = index * stepX;
    const y = height - 10 - value * stepY;

    if (index === 0) {
      path.moveTo(x, y);
    } else {
      path.lineTo(x, y);
    }
  });

  // Create area path for gradient fill
  const areaPath = Skia.Path.MakeFromSVGString(path.toSVGString() || '');
  if (areaPath) {
    areaPath.lineTo(width, height - 10);
    areaPath.lineTo(0, height - 10);
    areaPath.close();
  }

  return (
    <View style={[styles.container, {height}]}>
      <Canvas style={{width, height}}>
        {/* Gradient fill */}
        {areaPath && (
          <Path path={areaPath}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(0, height)}
              colors={[chartColor + '40', chartColor + '00']}
            />
          </Path>
        )}

        {/* Line stroke */}
        <Path
          path={path}
          color={chartColor}
          style="stroke"
          strokeWidth={3}
          strokeCap="round"
          strokeJoin="round"
        />
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});
