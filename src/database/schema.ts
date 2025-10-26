/**
 * WatermelonDB Schema Definition
 * SQLite schema for offline-first data storage
 */

import {appSchema, tableSchema} from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'habits',
      columns: [
        {name: 'title', type: 'string'},
        {name: 'description', type: 'string', isOptional: true},
        {name: 'color', type: 'string'},
        {name: 'icon', type: 'string', isOptional: true},
        {name: 'frequency', type: 'string'},
        {name: 'target_days', type: 'string', isOptional: true}, // JSON array
        {name: 'reminder_time', type: 'string', isOptional: true},
        {name: 'archived', type: 'boolean'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'habit_entries',
      columns: [
        {name: 'habit_id', type: 'string', isIndexed: true},
        {name: 'date', type: 'string', isIndexed: true}, // YYYY-MM-DD
        {name: 'completed', type: 'boolean'},
        {name: 'note', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'streaks',
      columns: [
        {name: 'habit_id', type: 'string', isIndexed: true},
        {name: 'current', type: 'number'},
        {name: 'longest', type: 'number'},
        {name: 'last_completed_date', type: 'string', isOptional: true},
        {name: 'start_date', type: 'string'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'categories',
      columns: [
        {name: 'name', type: 'string'},
        {name: 'color', type: 'string'},
        {name: 'icon', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'settings',
      columns: [
        {name: 'key', type: 'string', isIndexed: true},
        {name: 'value', type: 'string'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
  ],
});
