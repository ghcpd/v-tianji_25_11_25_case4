import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '../components/TaskCard';
import type { Task } from '../types';

// Mock @dnd-kit/core
vi.mock('@dnd-kit/core', () => ({
  useDraggable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: vi.fn(),
    transform: null,
    isDragging: false,
  }),
}));

const mockTask: Task = {
  id: 'test-task-1',
  title: 'Test Task',
  description: 'Test Description',
  date: '2025-01-15',
  completed: false,
  createdAt: '2025-01-01T00:00:00.000Z',
};

const mockCompletedTask: Task = {
  ...mockTask,
  id: 'test-task-2',
  completed: true,
};

describe('TaskCard', () => {
  it('renders task title', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('renders task description', () => {
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('calls onToggleComplete when checkbox is clicked', () => {
    const onToggleComplete = vi.fn();
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={onToggleComplete}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    const checkbox = screen.getByTestId('task-checkbox-test-task-1');
    fireEvent.click(checkbox);

    expect(onToggleComplete).toHaveBeenCalledWith('test-task-1');
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = vi.fn();
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={vi.fn()}
        onDelete={onDelete}
        onEdit={vi.fn()}
      />
    );

    const deleteBtn = screen.getByTestId('task-delete-test-task-1');
    fireEvent.click(deleteBtn);

    expect(onDelete).toHaveBeenCalledWith('test-task-1');
  });

  it('calls onEdit when edit button is clicked', () => {
    const onEdit = vi.fn();
    render(
      <TaskCard
        task={mockTask}
        onToggleComplete={vi.fn()}
        onDelete={vi.fn()}
        onEdit={onEdit}
      />
    );

    const editBtn = screen.getByTestId('task-edit-test-task-1');
    fireEvent.click(editBtn);

    expect(onEdit).toHaveBeenCalledWith(mockTask);
  });

  it('shows completed styling when task is completed', () => {
    render(
      <TaskCard
        task={mockCompletedTask}
        onToggleComplete={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    const taskCard = screen.getByTestId('task-test-task-2');
    expect(taskCard).toHaveClass('completed');
  });

  it('shows checkbox as checked when task is completed', () => {
    render(
      <TaskCard
        task={mockCompletedTask}
        onToggleComplete={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    const checkbox = screen.getByTestId('task-checkbox-test-task-2') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });
});
