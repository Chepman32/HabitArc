/**
 * Date Utilities
 * Helper functions for date manipulation
 */

import {format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, addDays, subDays, differenceInDays, parseISO, isToday, isYesterday} from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr);
};

export const getTodayString = (): string => {
  return formatDate(new Date());
};

export const getYesterdayString = (): string => {
  return formatDate(subDays(new Date(), 1));
};

export const getWeekRange = (date: Date = new Date(), weekStartsOn: number = 0) => {
  const start = startOfWeek(date, {weekStartsOn: weekStartsOn as 0 | 1 | 2 | 3 | 4 | 5 | 6});
  const end = endOfWeek(date, {weekStartsOn: weekStartsOn as 0 | 1 | 2 | 3 | 4 | 5 | 6});
  return {start, end};
};

export const getMonthRange = (date: Date = new Date()) => {
  return {
    start: startOfMonth(date),
    end: endOfMonth(date),
  };
};

export const getDaysBetween = (start: Date | string, end: Date | string): number => {
  const startDate = typeof start === 'string' ? parseISO(start) : start;
  const endDate = typeof end === 'string' ? parseISO(end) : end;
  return differenceInDays(endDate, startDate);
};

export const isDateToday = (date: Date | string): boolean => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isToday(d);
};

export const isDateYesterday = (date: Date | string): boolean => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isYesterday(d);
};

export const generateDateRange = (start: Date, end: Date): string[] => {
  const dates: string[] = [];
  let currentDate = start;

  while (currentDate <= end) {
    dates.push(formatDate(currentDate));
    currentDate = addDays(currentDate, 1);
  }

  return dates;
};

export const getWeekDates = (weekStartsOn: number = 0): Date[] => {
  const {start} = getWeekRange(new Date(), weekStartsOn);
  return Array.from({length: 7}, (_, i) => addDays(start, i));
};

export const getDayName = (date: Date, short: boolean = false): string => {
  return format(date, short ? 'EEE' : 'EEEE');
};

export const getMonthName = (date: Date, short: boolean = false): string => {
  return format(date, short ? 'MMM' : 'MMMM');
};
