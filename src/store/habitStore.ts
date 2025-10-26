/**
 * Habit Store - Zustand
 * State management for habits
 */

import {create} from 'zustand';
import {Habit, HabitColor, HabitFrequency} from '@/types';
import database from '@/database';
import {Q} from '@nozbe/watermelondb';

interface HabitStore {
  habits: Habit[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchHabits: () => Promise<void>;
  createHabit: (habitData: Omit<Habit, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Habit>;
  updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  getHabitById: (id: string) => Habit | undefined;
}

export const useHabitStore = create<HabitStore>((set, get) => ({
  habits: [],
  loading: false,
  error: null,

  fetchHabits: async () => {
    set({loading: true, error: null});
    try {
      const habitsCollection = database.get('habits');
      const habitRecords = await habitsCollection
        .query(Q.where('archived', false), Q.sortBy('created_at', Q.desc))
        .fetch();

      const habits: Habit[] = habitRecords.map(record => ({
        id: record.id,
        title: (record as any).title,
        description: (record as any).description,
        color: (record as any).color,
        icon: (record as any).icon,
        frequency: (record as any).frequency,
        targetDays: (record as any).targetDays
          ? JSON.parse((record as any).targetDays)
          : undefined,
        reminderTime: (record as any).reminderTime,
        createdAt: (record as any).createdAt.toISOString(),
        updatedAt: (record as any).updatedAt.toISOString(),
        archived: (record as any).archived,
      }));

      set({habits, loading: false});
    } catch (error) {
      set({error: (error as Error).message, loading: false});
    }
  },

  createHabit: async habitData => {
    try {
      const habitsCollection = database.get('habits');
      const newHabit = await database.write(async () => {
        return await habitsCollection.create((record: any) => {
          record.title = habitData.title;
          record.description = habitData.description || '';
          record.color = habitData.color || HabitColor.BLUE;
          record.icon = habitData.icon || '';
          record.frequency = habitData.frequency || HabitFrequency.DAILY;
          record.targetDays = habitData.targetDays
            ? JSON.stringify(habitData.targetDays)
            : '';
          record.reminderTime = habitData.reminderTime || '';
          record.archived = false;
        });
      });

      const habit: Habit = {
        id: newHabit.id,
        title: (newHabit as any).title,
        description: (newHabit as any).description,
        color: (newHabit as any).color,
        icon: (newHabit as any).icon,
        frequency: (newHabit as any).frequency,
        targetDays: (newHabit as any).targetDays
          ? JSON.parse((newHabit as any).targetDays)
          : undefined,
        reminderTime: (newHabit as any).reminderTime,
        createdAt: (newHabit as any).createdAt.toISOString(),
        updatedAt: (newHabit as any).updatedAt.toISOString(),
        archived: false,
      };

      set(state => ({habits: [habit, ...state.habits]}));
      return habit;
    } catch (error) {
      throw new Error(`Failed to create habit: ${(error as Error).message}`);
    }
  },

  updateHabit: async (id, updates) => {
    try {
      const habitsCollection = database.get('habits');
      const record = await habitsCollection.find(id);

      await database.write(async () => {
        await record.update((r: any) => {
          if (updates.title !== undefined) r.title = updates.title;
          if (updates.description !== undefined) r.description = updates.description;
          if (updates.color !== undefined) r.color = updates.color;
          if (updates.icon !== undefined) r.icon = updates.icon;
          if (updates.frequency !== undefined) r.frequency = updates.frequency;
          if (updates.targetDays !== undefined)
            r.targetDays = JSON.stringify(updates.targetDays);
          if (updates.reminderTime !== undefined)
            r.reminderTime = updates.reminderTime;
        });
      });

      await get().fetchHabits();
    } catch (error) {
      throw new Error(`Failed to update habit: ${(error as Error).message}`);
    }
  },

  deleteHabit: async id => {
    try {
      const habitsCollection = database.get('habits');
      const record = await habitsCollection.find(id);

      await database.write(async () => {
        await record.markAsDeleted();
      });

      set(state => ({habits: state.habits.filter(h => h.id !== id)}));
    } catch (error) {
      throw new Error(`Failed to delete habit: ${(error as Error).message}`);
    }
  },

  archiveHabit: async id => {
    try {
      const habitsCollection = database.get('habits');
      const record = await habitsCollection.find(id);

      await database.write(async () => {
        await record.update((r: any) => {
          r.archived = true;
        });
      });

      set(state => ({habits: state.habits.filter(h => h.id !== id)}));
    } catch (error) {
      throw new Error(`Failed to archive habit: ${(error as Error).message}`);
    }
  },

  getHabitById: id => {
    return get().habits.find(h => h.id === id);
  },
}));
