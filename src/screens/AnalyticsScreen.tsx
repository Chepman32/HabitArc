/**
 * Analytics Screen
 * Detailed habit analytics and visualizations
 */

import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, SafeAreaView} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {useTheme} from '@/theme';
import {useHabitStore} from '@/store';
import {Card} from '@/components/base';
import {StreakChart, CircularProgress} from '@/components/charts';
import {calculateStreak, getCompletionRate} from '@/utils';
import database from '@/database';
import {Q} from '@nozbe/watermelondb';
import {HabitEntry} from '@/types';

export const AnalyticsScreen: React.FC = () => {
  const theme = useTheme();
  const route = useRoute();
  const {getHabitById} = useHabitStore();

  const habitId = (route.params as any)?.habitId;
  const habit = habitId ? getHabitById(habitId) : null;

  const [entries, setEntries] = useState<HabitEntry[]>([]);
  const [streak, setStreak] = useState({current: 0, longest: 0});
  const [completionRate, setCompletionRate] = useState(0);
  const [weeklyData, setWeeklyData] = useState<number[]>([]);

  useEffect(() => {
    if (habitId) {
      loadAnalytics();
    }
  }, [habitId]);

  const loadAnalytics = async () => {
    const entriesCollection = database.get('habit_entries');
    const habitEntries = await entriesCollection
      .query(Q.where('habit_id', habitId), Q.sortBy('date', Q.desc))
      .fetch();

    const entriesData: HabitEntry[] = habitEntries.map(e => ({
      id: e.id,
      habitId: (e as any).habitId,
      date: (e as any).date,
      completed: (e as any).completed,
      note: (e as any).note,
      createdAt: (e as any).createdAt.toISOString(),
      updatedAt: (e as any).updatedAt.toISOString(),
    }));

    setEntries(entriesData);

    // Calculate stats
    const streakData = calculateStreak(entriesData);
    setStreak(streakData);

    const rate = getCompletionRate(entriesData, 30);
    setCompletionRate(rate);

    // Get last 30 days data for chart
    const chartData = Array(30).fill(0);
    entriesData.slice(0, 30).forEach((entry, index) => {
      if (entry.completed) {
        chartData[29 - index] = 1;
      }
    });
    setWeeklyData(chartData);
  };

  if (!habit) {
    return (
      <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <Text style={[theme.typography.bodyLarge, {color: theme.colors.textSecondary}]}>
          Habit not found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <Text style={[theme.typography.displayMedium, {color: theme.colors.text}]}>
          Analytics
        </Text>
        <Text style={[theme.typography.bodyLarge, {color: theme.colors.textSecondary, marginTop: 4}]}>
          {habit.title}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Completion Rate */}
        <Card style={styles.statCard}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 16}]}>
            30-Day Completion Rate
          </Text>
          <View style={styles.progressCenter}>
            <CircularProgress progress={completionRate} color={habit.color} size={140} />
          </View>
        </Card>

        {/* Streaks */}
        <View style={styles.streakRow}>
          <Card style={[styles.streakCard, {flex: 1, marginRight: 8}]}>
            <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary}]}>
              Current Streak
            </Text>
            <Text style={[theme.typography.displayMedium, {color: habit.color, marginTop: 8}]}>
              {streak.current}
            </Text>
            <Text style={[theme.typography.bodySmall, {color: theme.colors.textTertiary}]}>
              days
            </Text>
          </Card>

          <Card style={[styles.streakCard, {flex: 1, marginLeft: 8}]}>
            <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary}]}>
              Longest Streak
            </Text>
            <Text style={[theme.typography.displayMedium, {color: theme.colors.text, marginTop: 8}]}>
              {streak.longest}
            </Text>
            <Text style={[theme.typography.bodySmall, {color: theme.colors.textTertiary}]}>
              days
            </Text>
          </Card>
        </View>

        {/* Chart */}
        <Card style={styles.chartCard}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 16}]}>
            Last 30 Days
          </Text>
          <StreakChart data={weeklyData} color={habit.color} />
        </Card>

        {/* Total Stats */}
        <Card style={styles.statCard}>
          <View style={styles.statRow}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Total Completions
            </Text>
            <Text style={[theme.typography.headingMedium, {color: theme.colors.text}]}>
              {entries.filter(e => e.completed).length}
            </Text>
          </View>

          <View style={[styles.statRow, {marginTop: 16}]}>
            <Text style={[theme.typography.bodyLarge, {color: theme.colors.text, flex: 1}]}>
              Total Days Tracked
            </Text>
            <Text style={[theme.typography.headingMedium, {color: theme.colors.text}]}>
              {entries.length}
            </Text>
          </View>
        </Card>
      </ScrollView>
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  statCard: {
    marginBottom: 16,
  },
  progressCenter: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  streakRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  streakCard: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  chartCard: {
    marginBottom: 16,
    paddingVertical: 20,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
