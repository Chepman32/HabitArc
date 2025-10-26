/**
 * Design System - Tokens
 * Production-ready design tokens with light/dark variants
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 9999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 48,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export const colors = {
  light: {
    // Primary palette
    primary: '#4D96FF',
    primaryDark: '#3A7BE0',
    primaryLight: '#7FB4FF',

    // Semantic colors
    success: '#6BCF7F',
    warning: '#FFD93D',
    error: '#FF6B6B',
    info: '#A084DC',

    // Neutral palette
    background: '#FFFFFF',
    surface: '#F8F9FA',
    surfaceVariant: '#E9ECEF',
    border: '#DEE2E6',

    // Text colors
    text: '#212529',
    textSecondary: '#6C757D',
    textTertiary: '#ADB5BD',
    textDisabled: '#CED4DA',

    // Interactive
    interactive: '#4D96FF',
    interactiveHover: '#3A7BE0',
    interactivePressed: '#2E5FC2',
    interactiveDisabled: '#CED4DA',

    // Overlays
    overlay: 'rgba(0, 0, 0, 0.5)',
    scrim: 'rgba(0, 0, 0, 0.3)',
  },
  dark: {
    // Primary palette
    primary: '#7FB4FF',
    primaryDark: '#5A9BFF',
    primaryLight: '#A3C8FF',

    // Semantic colors
    success: '#81D98F',
    warning: '#FFE066',
    error: '#FF8080',
    info: '#B399E6',

    // Neutral palette
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2C2C2C',
    border: '#3A3A3A',

    // Text colors
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textTertiary: '#808080',
    textDisabled: '#505050',

    // Interactive
    interactive: '#7FB4FF',
    interactiveHover: '#A3C8FF',
    interactivePressed: '#C7DCFF',
    interactiveDisabled: '#505050',

    // Overlays
    overlay: 'rgba(0, 0, 0, 0.7)',
    scrim: 'rgba(0, 0, 0, 0.5)',
  },
} as const;

export const typography = {
  displayLarge: {
    fontSize: fontSize.display,
    fontWeight: fontWeight.bold,
    lineHeight: 56,
  },
  displayMedium: {
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.bold,
    lineHeight: 40,
  },
  headingLarge: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    lineHeight: 32,
  },
  headingMedium: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    lineHeight: 28,
  },
  headingSmall: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    lineHeight: 24,
  },
  bodyLarge: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.regular,
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    lineHeight: 16,
  },
  labelLarge: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    lineHeight: 20,
  },
  labelMedium: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: 16,
  },
  labelSmall: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    lineHeight: 12,
  },
} as const;

export const animation = {
  spring: {
    default: {stiffness: 240, damping: 18, mass: 1},
    gentle: {stiffness: 180, damping: 22, mass: 1},
    bouncy: {stiffness: 320, damping: 14, mass: 1},
  },
  timing: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeOut: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0.0, 1, 1)',
    easeInOut: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    sharp: 'cubic-bezier(0.4, 0.0, 0.6, 1)',
  },
} as const;

export const hitSlop = {
  small: {top: 8, bottom: 8, left: 8, right: 8},
  medium: {top: 12, bottom: 12, left: 12, right: 12},
  large: {top: 16, bottom: 16, left: 16, right: 16},
} as const;
