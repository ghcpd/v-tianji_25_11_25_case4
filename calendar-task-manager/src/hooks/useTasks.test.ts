import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTasks } from '../hooks/useTasks';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('useTasks', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('should initialize with empty tasks', () => {
    const { result } = renderHook(() => useTasks());
    expect(result.current.tasks).toEqual([]);
  });

  it('should add a new task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Test Task', 'Test Description', '2025-01-15');
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0]).toMatchObject({
      title: 'Test Task',
      description: 'Test Description',
      date: '2025-01-15',
      completed: false,
    });
  });

  it('should update a task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Original', 'Desc', '2025-01-15');
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.updateTask(taskId, { title: 'Updated Title' });
    });

    expect(result.current.tasks[0].title).toBe('Updated Title');
  });

  it('should delete a task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Task to Delete', '', '2025-01-15');
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(taskId);
    });

    expect(result.current.tasks).toHaveLength(0);
  });

  it('should toggle task completion', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Toggle Task', '', '2025-01-15');
    });

    const taskId = result.current.tasks[0].id;
    expect(result.current.tasks[0].completed).toBe(false);

    act(() => {
      result.current.toggleTaskComplete(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(true);

    act(() => {
      result.current.toggleTaskComplete(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(false);
  });

  it('should move task to a new date', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Move Task', '', '2025-01-15');
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.moveTask(taskId, '2025-01-20');
    });

    expect(result.current.tasks[0].date).toBe('2025-01-20');
  });

  it('should get tasks for a specific date', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask('Task 1', '', '2025-01-15');
      result.current.addTask('Task 2', '', '2025-01-15');
      result.current.addTask('Task 3', '', '2025-01-16');
    });

    const tasksFor15th = result.current.getTasksForDate('2025-01-15');
    expect(tasksFor15th).toHaveLength(2);

    const tasksFor16th = result.current.getTasksForDate('2025-01-16');
    expect(tasksFor16th).toHaveLength(1);
  });

  it('should calculate weekly summary', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      // Add tasks for the week of Jan 12-18, 2025
      result.current.addTask('Task 1', '', '2025-01-13');
      result.current.addTask('Task 2', '', '2025-01-14');
      result.current.addTask('Task 3', '', '2025-01-15');
    });

    // Mark one task as complete
    act(() => {
      result.current.toggleTaskComplete(result.current.tasks[0].id);
    });

    const summary = result.current.getWeeklySummary(new Date('2025-01-15'));

    expect(summary.totalTasks).toBe(3);
    expect(summary.completedTasks).toBe(1);
    expect(summary.pendingTasks).toBe(2);
    expect(summary.completionRate).toBe(33);
  });
});
