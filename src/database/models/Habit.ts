/**
 * Habit Model - WatermelonDB
 */

import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, relation, children} from '@nozbe/watermelondb/decorators';
import type {Associations} from '@nozbe/watermelondb/Model';

export default class Habit extends Model {
  static table = 'habits';

  static associations: Associations = {
    habit_entries: {type: 'has_many', foreignKey: 'habit_id'},
    streaks: {type: 'has_many', foreignKey: 'habit_id'},
  };

  @field('title') title!: string;
  @field('description') description?: string;
  @field('color') color!: string;
  @field('icon') icon?: string;
  @field('frequency') frequency!: string;
  @field('target_days') targetDays?: string; // JSON string
  @field('reminder_time') reminderTime?: string;
  @field('archived') archived!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('habit_entries') entries: any;
  @children('streaks') streaks: any;
}
