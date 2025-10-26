/**
 * Streak Calculation Utilities
 */

import {HabitEntry} from '@/types';
import {getTodayString, getYesterdayString, getDaysBetween, formatDate} from './dateUtils';
import {subDays, parseISO} from 'date-fns';

export interface StreakData {
  current: number;
  longest: number;
  lastCompletedDate?: string;
}

export const calculateStreak = (entries: HabitEntry[]): StreakData => {
  if (entries.length === 0) {
    return {current: 0, longest: 0};
  }

  // Sort entries by date descending
  const sorted = [...entries]
    .filter(e => e.completed)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) {
    return {current: 0, longest: 0};
  }

  const today = getTodayString();
  const yesterday = getYesterdayString();
  const mostRecent = sorted[0].date;

  let current = 0;
  let longest = 0;
  let tempStreak = 0;

  // Calculate current streak
  if (mostRecent === today || mostRecent === yesterday) {
    let checkDate = mostRecent;
    for (const entry of sorted) {
      if (entry.date === checkDate) {
        current++;
        checkDate = formatDate(subDays(parseISO(checkDate), 1));
      } else if (getDaysBetween(entry.date, checkDate) > 1) {
        break;
      }
    }
  }

  // Calculate longest streak
  let currentStreak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const daysDiff = getDaysBetween(sorted[i + 1].date, sorted[i].date);

    if (daysDiff === 1) {
      currentStreak++;
      longest = Math.max(longest, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  longest = Math.max(longest, current, currentStreak);

  return {
    current,
    longest,
    lastCompletedDate: sorted[0].date,
  };
};

export const getCompletionRate = (entries: HabitEntry[], days: number = 30): number => {
  if (entries.length === 0) return 0;

  const completed = entries.filter(e => e.completed).length;
  return Math.round((completed / days) * 100);
};

export const getWeeklyCompletions = (entries: HabitEntry[]): number[] => {
  const weekData = Array(7).fill(0);

  entries.forEach(entry => {
    if (entry.completed) {
      const dayOfWeek = parseISO(entry.date).getDay();
      weekData[dayOfWeek]++;
    }
  });

  return weekData;
};
