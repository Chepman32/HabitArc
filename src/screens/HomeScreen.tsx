/**
 * Home Screen
 * Main dashboard with habit list and daily tracking
 */

import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@/theme';
import {useHabitStore} from '@/store';
import {Card, Button} from '@/components/base';
import {Habit} from '@/types';
import {getTodayString} from '@/utils';
import database from '@/database';
import {Q} from '@nozbe/watermelondb';

export const HomeScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const {habits, fetchHabits, loading} = useHabitStore();
  const [completedToday, setCompletedToday] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await fetchHabits();
    await loadTodayCompletions();
  };

  const loadTodayCompletions = async () => {
    const today = getTodayString();
    const entriesCollection = database.get('habit_entries');
    const todayEntries = await entriesCollection
      .query(Q.where('date', today), Q.where('completed', true))
      .fetch();

    const completed = new Set(todayEntries.map(e => (e as any).habitId));
    setCompletedToday(completed);
  };

  const toggleHabitCompletion = async (habitId: string) => {
    const today = getTodayString();
    const entriesCollection = database.get('habit_entries');

    try {
      // Check if entry exists
      const existing = await entriesCollection
        .query(Q.where('habit_id', habitId), Q.where('date', today))
        .fetch();

      if (existing.length > 0) {
        // Update existing
        await database.write(async () => {
          await existing[0].update((record: any) => {
            record.completed = !record.completed;
          });
        });
      } else {
        // Create new
        await database.write(async () => {
          await entriesCollection.create((record: any) => {
            record.habitId = habitId;
            record.date = today;
            record.completed = true;
          });
        });
      }

      await loadTodayCompletions();
    } catch (error) {
      console.error('Error toggling habit:', error);
    }
  };

  const renderHabit = ({item}: {item: Habit}) => {
    const isCompleted = completedToday.has(item.id);

    return (
      <Card
        style={styles.habitCard}
        onPress={() => toggleHabitCompletion(item.id)}
        onLongPress={() => (navigation as any).navigate('HabitEditor', {habitId: item.id})}>
        <View style={styles.habitContent}>
          <View style={[styles.habitColor, {backgroundColor: item.color}]} />
          <View style={styles.habitInfo}>
            <Text style={[theme.typography.labelLarge, {color: theme.colors.text}]}>
              {item.title}
            </Text>
            {item.description && (
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.textSecondary, marginTop: 2},
                ]}>
                {item.description}
              </Text>
            )}
          </View>
          <View
            style={[
              styles.checkbox,
              {borderColor: item.color},
              isCompleted && {backgroundColor: item.color},
            ]}>
            {isCompleted && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <Text style={[theme.typography.displayMedium, {color: theme.colors.text}]}>
          HabitArc
        </Text>
        <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
          {getTodayString()}
        </Text>
      </View>

      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text
              style={[theme.typography.bodyLarge, {color: theme.colors.textSecondary, textAlign: 'center'}]}>
              No habits yet. Create your first habit to get started!
            </Text>
          </View>
        }
      />

      <View style={styles.fab}>
        <Button
          title="+ New Habit"
          onPress={() => (navigation as any).navigate('HabitEditor')}
          variant="primary"
          size="large"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  habitCard: {
    marginBottom: 12,
  },
  habitContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  habitColor: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  habitInfo: {
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
  },
  emptyState: {
    paddingTop: 60,
    paddingHorizontal: 32,
  },
});
