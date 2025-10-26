/**
 * Theme system with light/dark mode support
 */

import {useColorScheme} from 'react-native';
import {colors, spacing, borderRadius, fontSize, fontWeight, shadows, typography, animation, hitSlop} from './tokens';

export type ThemeMode = 'light' | 'dark';

export interface Theme {
  colors: typeof colors.light;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  shadows: typeof shadows;
  typography: typeof typography;
  animation: typeof animation;
  hitSlop: typeof hitSlop;
  mode: ThemeMode;
}

export const createTheme = (mode: ThemeMode = 'light'): Theme => ({
  colors: mode === 'dark' ? colors.dark : colors.light,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  shadows,
  typography,
  animation,
  hitSlop,
  mode,
});

export const useTheme = (): Theme => {
  const colorScheme = useColorScheme();
  return createTheme(colorScheme === 'dark' ? 'dark' : 'light');
};

export {colors, spacing, borderRadius, fontSize, fontWeight, shadows, typography, animation, hitSlop};

export default createTheme;
