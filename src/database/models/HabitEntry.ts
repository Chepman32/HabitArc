/**
 * HabitEntry Model - WatermelonDB
 */

import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, relation, immutableRelation} from '@nozbe/watermelondb/decorators';
import type {Associations} from '@nozbe/watermelondb/Model';
import Habit from './Habit';

export default class HabitEntry extends Model {
  static table = 'habit_entries';

  static associations: Associations = {
    habits: {type: 'belongs_to', key: 'habit_id'},
  };

  @field('habit_id') habitId!: string;
  @field('date') date!: string;
  @field('completed') completed!: boolean;
  @field('note') note?: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @immutableRelation('habits', 'habit_id') habit!: Habit;
}
