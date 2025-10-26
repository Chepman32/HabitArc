/**
 * Database Configuration - WatermelonDB
 */

import {Database} from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import {schema} from './schema';
import {Habit, HabitEntry, Streak} from './models';

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'HabitArc',
  jsi: true, // JSI for better performance on new architecture
  onSetUpError: error => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [Habit, HabitEntry, Streak],
});

export default database;
