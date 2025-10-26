/**
 * Streak Utilities Tests
 */

import {calculateStreak, getCompletionRate} from '../streakUtils';
import {HabitEntry} from '@/types';

describe('streakUtils', () => {
  describe('calculateStreak', () => {
    it('should return zero streak for empty entries', () => {
      const result = calculateStreak([]);
      expect(result.current).toBe(0);
      expect(result.longest).toBe(0);
    });

    it('should calculate current streak correctly', () => {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      const entries: HabitEntry[] = [
        {
          id: '1',
          habitId: 'h1',
          date: today,
          completed: true,
          createdAt: today,
          updatedAt: today,
        },
        {
          id: '2',
          habitId: 'h1',
          date: yesterday,
          completed: true,
          createdAt: yesterday,
          updatedAt: yesterday,
        },
      ];

      const result = calculateStreak(entries);
      expect(result.current).toBeGreaterThan(0);
    });

    it('should calculate longest streak correctly', () => {
      const entries: HabitEntry[] = [
        {id: '1', habitId: 'h1', date: '2025-01-01', completed: true, createdAt: '', updatedAt: ''},
        {id: '2', habitId: 'h1', date: '2025-01-02', completed: true, createdAt: '', updatedAt: ''},
        {id: '3', habitId: 'h1', date: '2025-01-03', completed: true, createdAt: '', updatedAt: ''},
        {id: '4', habitId: 'h1', date: '2025-01-05', completed: true, createdAt: '', updatedAt: ''},
      ];

      const result = calculateStreak(entries);
      expect(result.longest).toBeGreaterThanOrEqual(3);
    });
  });

  describe('getCompletionRate', () => {
    it('should return 0 for empty entries', () => {
      const rate = getCompletionRate([], 30);
      expect(rate).toBe(0);
    });

    it('should calculate completion rate correctly', () => {
      const entries: HabitEntry[] = [
        {id: '1', habitId: 'h1', date: '2025-01-01', completed: true, createdAt: '', updatedAt: ''},
        {id: '2', habitId: 'h1', date: '2025-01-02', completed: true, createdAt: '', updatedAt: ''},
        {id: '3', habitId: 'h1', date: '2025-01-03', completed: false, createdAt: '', updatedAt: ''},
      ];

      const rate = getCompletionRate(entries, 30);
      expect(rate).toBeGreaterThan(0);
      expect(rate).toBeLessThanOrEqual(100);
    });
  });
});
