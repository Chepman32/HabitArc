/**
 * Data Export Service
 * Export habit data to JSON/CSV
 */

import RNFS from 'react-native-fs';
import {Share, Platform} from 'react-native';
import database from '@/database';
import {format} from 'date-fns';

class ExportService {
  async exportToJSON(): Promise<void> {
    try {
      // Fetch all data
      const habitsCollection = database.get('habits');
      const entriesCollection = database.get('habit_entries');

      const habits = await habitsCollection.query().fetch();
      const entries = await entriesCollection.query().fetch();

      const exportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        habits: habits.map(h => ({
          id: h.id,
          title: (h as any).title,
          description: (h as any).description,
          color: (h as any).color,
          frequency: (h as any).frequency,
          createdAt: (h as any).createdAt.toISOString(),
        })),
        entries: entries.map(e => ({
          id: e.id,
          habitId: (e as any).habitId,
          date: (e as any).date,
          completed: (e as any).completed,
          note: (e as any).note,
        })),
      };

      const json = JSON.stringify(exportData, null, 2);
      const fileName = `HabitArc_Export_${format(new Date(), 'yyyy-MM-dd')}.json`;
      const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      await RNFS.writeFile(path, json, 'utf8');

      // Share file
      await Share.share({
        title: 'HabitArc Data Export',
        message: 'Your HabitArc data export',
        url: Platform.OS === 'ios' ? path : `file://${path}`,
      });
    } catch (error) {
      console.error('Export failed:', error);
      throw error;
    }
  }

  async exportToCSV(): Promise<void> {
    try {
      const entriesCollection = database.get('habit_entries');
      const habitsCollection = database.get('habits');

      const entries = await entriesCollection.query().fetch();
      const habits = await habitsCollection.query().fetch();

      // Create habit lookup
      const habitMap = new Map(habits.map(h => [h.id, (h as any).title]));

      // Generate CSV
      const csvRows = ['Habit,Date,Completed,Note'];

      entries.forEach(entry => {
        const habitTitle = habitMap.get((entry as any).habitId) || 'Unknown';
        const date = (entry as any).date;
        const completed = (entry as any).completed ? 'Yes' : 'No';
        const note = (entry as any).note || '';

        csvRows.push(`"${habitTitle}","${date}","${completed}","${note}"`);
      });

      const csv = csvRows.join('\n');
      const fileName = `HabitArc_Export_${format(new Date(), 'yyyy-MM-dd')}.csv`;
      const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      await RNFS.writeFile(path, csv, 'utf8');

      // Share file
      await Share.share({
        title: 'HabitArc CSV Export',
        message: 'Your HabitArc data export (CSV)',
        url: Platform.OS === 'ios' ? path : `file://${path}`,
      });
    } catch (error) {
      console.error('CSV export failed:', error);
      throw error;
    }
  }

  async importFromJSON(filePath: string): Promise<void> {
    try {
      const fileContent = await RNFS.readFile(filePath, 'utf8');
      const importData = JSON.parse(fileContent);

      // Validate data structure
      if (!importData.version || !importData.habits || !importData.entries) {
        throw new Error('Invalid import file format');
      }

      // Import habits and entries
      await database.write(async () => {
        const habitsCollection = database.get('habits');
        const entriesCollection = database.get('habit_entries');

        // Import habits
        for (const habitData of importData.habits) {
          await habitsCollection.create((record: any) => {
            record.title = habitData.title;
            record.description = habitData.description || '';
            record.color = habitData.color;
            record.frequency = habitData.frequency;
            record.archived = false;
          });
        }

        // Import entries
        for (const entryData of importData.entries) {
          await entriesCollection.create((record: any) => {
            record.habitId = entryData.habitId;
            record.date = entryData.date;
            record.completed = entryData.completed;
            record.note = entryData.note || '';
          });
        }
      });

      console.log('Import completed successfully');
    } catch (error) {
      console.error('Import failed:', error);
      throw error;
    }
  }
}

export default new ExportService();
