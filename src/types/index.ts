/**
 * Core type definitions for HabitArc
 */

export type HabitId = string;
export type UserId = string;
export type CategoryId = string;
export type StreakId = string;

export enum HabitFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  CUSTOM = 'custom',
}

export enum HabitColor {
  RED = '#FF6B6B',
  ORANGE = '#FFA066',
  YELLOW = '#FFD93D',
  GREEN = '#6BCF7F',
  BLUE = '#4D96FF',
  PURPLE = '#A084DC',
  PINK = '#FF90BC',
  GRAY = '#95A3B3',
}

export interface Habit {
  id: HabitId;
  title: string;
  description?: string;
  color: HabitColor;
  icon?: string;
  frequency: HabitFrequency;
  targetDays?: number[]; // [0-6] for weekly
  reminderTime?: string; // ISO time string
  createdAt: string;
  updatedAt: string;
  archived: boolean;
}

export interface HabitEntry {
  id: string;
  habitId: HabitId;
  date: string; // ISO date string YYYY-MM-DD
  completed: boolean;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Streak {
  id: StreakId;
  habitId: HabitId;
  current: number;
  longest: number;
  lastCompletedDate?: string;
  startDate: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  color: string;
  icon?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  weekStartsOn: number; // 0 = Sunday, 1 = Monday
  isPro: boolean;
}

export interface AnalyticsData {
  habitId: HabitId;
  completionRate: number;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  weeklyData: {date: string; completed: boolean}[];
  monthlyData: {month: string; completions: number}[];
}

// Component prop types
export interface BaseComponentProps {
  testID?: string;
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

// Animation types
export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass?: number;
}

export interface TimingConfig {
  duration: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
}

// Gesture types
export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pan'
  | 'pinch'
  | 'drag'
  | 'swipe'
  | 'fling'
  | 'edgeSwipe'
  | 'hover'
  | 'pressAndHold'
  | 'scroll';

export interface GestureConfig {
  type: GestureType;
  enabled?: boolean;
  minDistance?: number;
  threshold?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}
