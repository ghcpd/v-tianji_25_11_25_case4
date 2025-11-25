import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTasks } from './useTasks';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useTasks', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should initialize empty task list', () => {
    const { result } = renderHook(() => useTasks());
    expect(result.current.tasks).toEqual([]);
  });

  it('should load tasks from localStorage', () => {
    const storedTasks = [
      {
        id: '1',
        title: 'Test Task',
        date: '2024-01-15',
        completed: false,
        createdAt: '2024-01-15T00:00:00Z',
      },
    ];
    localStorageMock.setItem('calendar-tasks', JSON.stringify(storedTasks));

    const { result } = renderHook(() => useTasks());
    expect(result.current.tasks).toEqual(storedTasks);
  });

  it('should add task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: 'New Task',
        date: '2024-01-15',
        completed: false,
      });
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].title).toBe('New Task');
    expect(result.current.tasks[0].id).toBeDefined();
    expect(result.current.tasks[0].createdAt).toBeDefined();
  });

  it('should update task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: 'Task',
        date: '2024-01-15',
        completed: false,
      });
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.updateTask(taskId, { completed: true });
    });

    expect(result.current.tasks[0].completed).toBe(true);
  });

  it('should delete task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: 'Task 1',
        date: '2024-01-15',
        completed: false,
      });
    });

    act(() => {
      result.current.addTask({
        title: 'Task 2',
        date: '2024-01-16',
        completed: false,
      });
    });

    expect(result.current.tasks).toHaveLength(2);

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(taskId);
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].title).toBe('Task 2');
  });

  it('should move task', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: 'Task',
        date: '2024-01-15',
        completed: false,
      });
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.moveTask(taskId, '2024-01-20');
    });

    expect(result.current.tasks[0].date).toBe('2024-01-20');
  });

  it('should toggle task completion status', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: 'Task',
        date: '2024-01-15',
        completed: false,
      });
    });

    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(true);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.tasks[0].completed).toBe(false);
  });
});

