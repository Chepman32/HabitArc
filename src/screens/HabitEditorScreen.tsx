/**
 * Habit Editor Screen
 * Create and edit habits
 */

import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTheme} from '@/theme';
import {useHabitStore} from '@/store';
import {Button} from '@/components/base';
import {HabitColor, HabitFrequency} from '@/types';

const HABIT_COLORS = Object.values(HabitColor);

export const HabitEditorScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const {createHabit, updateHabit, getHabitById} = useHabitStore();

  const habitId = (route.params as any)?.habitId;
  const isEditing = !!habitId;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState<HabitColor>(HabitColor.BLUE);
  const [frequency, setFrequency] = useState<HabitFrequency>(HabitFrequency.DAILY);

  useEffect(() => {
    if (isEditing) {
      const habit = getHabitById(habitId);
      if (habit) {
        setTitle(habit.title);
        setDescription(habit.description || '');
        setColor(habit.color as HabitColor);
        setFrequency(habit.frequency as HabitFrequency);
      }
    }
  }, [habitId, isEditing]);

  const handleSave = async () => {
    if (!title.trim()) return;

    try {
      if (isEditing) {
        await updateHabit(habitId, {
          title,
          description,
          color,
          frequency,
        });
      } else {
        await createHabit({
          title,
          description,
          color,
          frequency,
          archived: false,
        });
      }

      navigation.goBack();
    } catch (error) {
      console.error('Failed to save habit:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[theme.typography.labelLarge, {color: theme.colors.primary}]}>
            Cancel
          </Text>
        </TouchableOpacity>
        <Text style={[theme.typography.headingMedium, {color: theme.colors.text}]}>
          {isEditing ? 'Edit Habit' : 'New Habit'}
        </Text>
        <View style={{width: 60}} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 8}]}>
            Title
          </Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Enter habit title"
            placeholderTextColor={theme.colors.textTertiary}
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderRadius: theme.borderRadius.md,
                ...theme.typography.bodyLarge,
              },
            ]}
          />
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 8}]}>
            Description (Optional)
          </Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Add a description"
            placeholderTextColor={theme.colors.textTertiary}
            multiline
            numberOfLines={3}
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
                borderRadius: theme.borderRadius.md,
                ...theme.typography.bodyMedium,
              },
            ]}
          />
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 12}]}>
            Color
          </Text>
          <View style={styles.colorGrid}>
            {HABIT_COLORS.map(c => (
              <TouchableOpacity
                key={c}
                onPress={() => setColor(c)}
                style={[
                  styles.colorOption,
                  {backgroundColor: c},
                  color === c && styles.colorOptionSelected,
                ]}>
                {color === c && <Text style={styles.colorCheckmark}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.labelMedium, {color: theme.colors.textSecondary, marginBottom: 12}]}>
            Frequency
          </Text>
          <View style={styles.frequencyOptions}>
            {Object.values(HabitFrequency).map(freq => (
              <TouchableOpacity
                key={freq}
                onPress={() => setFrequency(freq)}
                style={[
                  styles.frequencyOption,
                  {
                    backgroundColor: frequency === freq ? theme.colors.primary : theme.colors.surface,
                    borderRadius: theme.borderRadius.md,
                  },
                ]}>
                <Text
                  style={[
                    theme.typography.labelMedium,
                    {color: frequency === freq ? '#FFFFFF' : theme.colors.text},
                  ]}>
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button title={isEditing ? 'Save Changes' : 'Create Habit'} onPress={handleSave} fullWidth size="large" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
  },
  input: {
    padding: 16,
    minHeight: 52,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorOptionSelected: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  colorCheckmark: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  frequencyOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  frequencyOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  footer: {
    padding: 16,
    paddingBottom: 24,
  },
});
