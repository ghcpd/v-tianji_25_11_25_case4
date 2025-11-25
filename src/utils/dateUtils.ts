import { format, startOfWeek, endOfWeek, addDays, parseISO, isSameDay } from 'date-fns';
import { enUS } from 'date-fns/locale';

export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-MM-dd');
};

export const getWeekStart = (date: Date): Date => {
  return startOfWeek(date, { weekStartsOn: 1 }); // Monday
};

export const getWeekEnd = (date: Date): Date => {
  return endOfWeek(date, { weekStartsOn: 1 }); // Monday
};

export const getWeekDates = (date: Date): Date[] => {
  const weekStart = getWeekStart(date);
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
};

export const isSameDate = (date1: string | Date, date2: string | Date): boolean => {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
};

export const getDayName = (date: Date): string => {
  return format(date, 'EEEE', { locale: enUS });
};

export const getDayNumber = (date: Date): string => {
  return format(date, 'd');
};

