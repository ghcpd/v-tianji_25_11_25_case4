import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Task } from './Task';
import { Task as TaskType } from '../types';

const renderTask = (props: {
  task: TaskType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) => {
  return render(
    <DndProvider backend={HTML5Backend}>
      <Task {...props} />
    </DndProvider>
  );
};

describe('Task', () => {
  const mockTask: TaskType = {
    id: '1',
    title: 'Test Task',
    description: 'Task Description',
    date: '2024-01-15',
    completed: false,
    createdAt: '2024-01-15T00:00:00Z',
  };

  it('should render task title', () => {
    renderTask({
      task: mockTask,
      onToggle: vi.fn(),
      onDelete: vi.fn(),
    });

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('should render task description', () => {
    renderTask({
      task: mockTask,
      onToggle: vi.fn(),
      onDelete: vi.fn(),
    });

    expect(screen.getByText('Task Description')).toBeInTheDocument();
  });

  it('should display incomplete status', () => {
    renderTask({
      task: mockTask,
      onToggle: vi.fn(),
      onDelete: vi.fn(),
    });

    const checkbox = screen.getByTestId('task-checkbox-1');
    expect(checkbox).not.toBeChecked();
  });

  it('should display completed status', () => {
    const completedTask = { ...mockTask, completed: true };
    renderTask({
      task: completedTask,
      onToggle: vi.fn(),
      onDelete: vi.fn(),
    });

    const checkbox = screen.getByTestId('task-checkbox-1');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    const onToggle = vi.fn();
    renderTask({
      task: mockTask,
      onToggle,
      onDelete: vi.fn(),
    });

    const checkbox = screen.getByTestId('task-checkbox-1');
    checkbox.click();

    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('should call onDelete when delete button is clicked', () => {
    const onDelete = vi.fn();
    renderTask({
      task: mockTask,
      onToggle: vi.fn(),
      onDelete,
    });

    const deleteBtn = screen.getByTestId('task-delete-1');
    deleteBtn.click();

    expect(onDelete).toHaveBeenCalledWith('1');
  });
});

