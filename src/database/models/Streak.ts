/**
 * Streak Model - WatermelonDB
 */

import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, immutableRelation} from '@nozbe/watermelondb/decorators';
import type {Associations} from '@nozbe/watermelondb/Model';
import Habit from './Habit';

export default class Streak extends Model {
  static table = 'streaks';

  static associations: Associations = {
    habits: {type: 'belongs_to', key: 'habit_id'},
  };

  @field('habit_id') habitId!: string;
  @field('current') current!: number;
  @field('longest') longest!: number;
  @field('last_completed_date') lastCompletedDate?: string;
  @field('start_date') startDate!: string;
  @readonly @date('updated_at') updatedAt!: Date;

  @immutableRelation('habits', 'habit_id') habit!: Habit;
}
