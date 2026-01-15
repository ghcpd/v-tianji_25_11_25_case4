import { describe, it, expect } from 'vitest';
import {
  formatDate,
  getWeekStart,
  getWeekEnd,
  getWeekDates,
  isSameDate,
  getDayName,
  getDayNumber,
} from './dateUtils';

describe('dateUtils', () => {
  describe('formatDate', () => {
    it('should format date as YYYY-MM-DD', () => {
      const date = new Date('2024-01-15');
      expect(formatDate(date)).toBe('2024-01-15');
    });

    it('should handle string dates', () => {
      expect(formatDate('2024-01-15')).toBe('2024-01-15');
    });
  });

  describe('getWeekStart', () => {
    it('should return Monday date', () => {
      const date = new Date('2024-01-17'); // Wednesday
      const weekStart = getWeekStart(date);
      expect(weekStart.getDay()).toBe(1); // Monday
    });
  });

  describe('getWeekEnd', () => {
    it('should return Sunday date', () => {
      const date = new Date('2024-01-17'); // Wednesday
      const weekEnd = getWeekEnd(date);
      expect(weekEnd.getDay()).toBe(0); // Sunday
    });
  });

  describe('getWeekDates', () => {
    it('should return 7 dates for a week', () => {
      const date = new Date('2024-01-17');
      const weekDates = getWeekDates(date);
      expect(weekDates).toHaveLength(7);
    });

    it('should start from Monday', () => {
      const date = new Date('2024-01-17');
      const weekDates = getWeekDates(date);
      expect(weekDates[0].getDay()).toBe(1);
    });
  });

  describe('isSameDate', () => {
    it('should correctly compare same dates', () => {
      expect(isSameDate('2024-01-15', '2024-01-15')).toBe(true);
    });

    it('should correctly compare different dates', () => {
      expect(isSameDate('2024-01-15', '2024-01-16')).toBe(false);
    });

    it('should handle Date objects', () => {
      const date1 = new Date('2024-01-15');
      const date2 = new Date('2024-01-15');
      expect(isSameDate(date1, date2)).toBe(true);
    });
  });

  describe('getDayName', () => {
    it('should return English day name', () => {
      const date = new Date('2024-01-15'); // Monday
      const dayName = getDayName(date);
      expect(dayName).toBe('Monday');
    });
  });

  describe('getDayNumber', () => {
    it('should return day number', () => {
      const date = new Date('2024-01-15');
      expect(getDayNumber(date)).toBe('15');
    });
  });
});

