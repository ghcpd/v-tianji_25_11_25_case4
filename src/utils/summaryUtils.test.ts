import { describe, it, expect } from 'vitest';
import { calculateWeeklySummary } from './summaryUtils';
import { Task } from '../types';

describe('summaryUtils', () => {
  describe('calculateWeeklySummary', () => {
    it('should correctly calculate weekly summary', () => {
      const currentDate = new Date('2024-01-17'); // Wednesday
      const tasks: Task[] = [
        {
          id: '1',
          title: 'Task 1',
          date: '2024-01-15', // Monday
          completed: true,
          createdAt: '2024-01-15T00:00:00Z',
        },
        {
          id: '2',
          title: 'Task 2',
          date: '2024-01-16', // Tuesday
          completed: false,
          createdAt: '2024-01-16T00:00:00Z',
        },
        {
          id: '3',
          title: 'Task 3',
          date: '2024-01-20', // Saturday
          completed: true,
          createdAt: '2024-01-20T00:00:00Z',
        },
        {
          id: '4',
          title: 'Task 4',
          date: '2024-01-10', // Last week
          completed: false,
          createdAt: '2024-01-10T00:00:00Z',
        },
      ];

      const summary = calculateWeeklySummary(tasks, currentDate);

      expect(summary.totalTasks).toBe(3);
      expect(summary.completedTasks).toBe(2);
      expect(summary.pendingTasks).toBe(1);
    });

    it('should handle empty task list', () => {
      const currentDate = new Date('2024-01-17');
      const tasks: Task[] = [];
      const summary = calculateWeeklySummary(tasks, currentDate);

      expect(summary.totalTasks).toBe(0);
      expect(summary.completedTasks).toBe(0);
      expect(summary.pendingTasks).toBe(0);
    });
  });
});

