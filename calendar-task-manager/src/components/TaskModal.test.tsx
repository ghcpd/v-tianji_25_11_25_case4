import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskModal } from '../components/TaskModal';

describe('TaskModal', () => {
  it('does not render when isOpen is false', () => {
    render(
      <TaskModal
        isOpen={false}
        onClose={vi.fn()}
        onSave={vi.fn()}
      />
    );

    expect(screen.queryByTestId('task-modal')).not.toBeInTheDocument();
  });

  it('renders when isOpen is true', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={vi.fn()}
        onSave={vi.fn()}
      />
    );

    expect(screen.getByTestId('task-modal')).toBeInTheDocument();
  });

  it('shows "New Task" title when creating new task', () => {
    render(
      <TaskModal
        isOpen={true}
        onClose={vi.fn()}
        onSave={vi.fn()}
      />
    );

    expect(screen.getByText('New Task')).toBeInTheDocument();
  });

  it('shows "Edit Task" title when editing existing task', () => {
    const existingTask = {
      id: 'test-1',
      title: 'Existing Task',
      description: 'Description',
      date: '2025-01-15',
      completed: false,
      createdAt: '2025-01-01T00:00:00.000Z',
    };

    render(
      <TaskModal
        isOpen={true}
        onClose={vi.fn()}
        onSave={vi.fn()}
        task={existingTask}
      />
    );

    expect(screen.getByText('Edit Task')).toBeInTheDocument();
  });

  it('pre-fills form when editing existing task', () => {
    const existingTask = {
      id: 'test-1',
      title: 'Existing Task',
      description: 'Test Description',
      date: '2025-01-15',
      completed: false,
      createdAt: '2025-01-01T00:00:00.000Z',
    };

    render(
      <TaskModal
        isOpen={true}
        onClose={vi.fn()}
        onSave={vi.fn()}
        task={existingTask}
      />
    );

    expect(screen.getByTestId('task-title-input')).toHaveValue('Existing Task');
    expect(screen.getByTestId('task-description-input')).toHaveValue('Test Description');
    expect(screen.getByTestId('task-date-input')).toHaveValue('2025-01-15');
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <TaskModal
        isOpen={true}
        onClose={onClose}
        onSave={vi.fn()}
      />
    );

    fireEvent.click(screen.getByTestId('modal-close'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose when clicking outside modal', () => {
    const onClose = vi.fn();
    render(
      <TaskModal
        isOpen={true}
        onClose={onClose}
        onSave={vi.fn()}
      />
    );

    fireEvent.click(screen.getByTestId('task-modal'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onSave with form data when submitted', () => {
    const onSave = vi.fn();
    const onClose = vi.fn();
    
    render(
      <TaskModal
        isOpen={true}
        onClose={onClose}
        onSave={onSave}
        initialDate="2025-01-15"
      />
    );

    fireEvent.change(screen.getByTestId('task-title-input'), {
      target: { value: 'New Task Title' },
    });
    fireEvent.change(screen.getByTestId('task-description-input'), {
      target: { value: 'New Description' },
    });

    fireEvent.click(screen.getByTestId('task-save-btn'));

    expect(onSave).toHaveBeenCalledWith('New Task Title', 'New Description', '2025-01-15');
    expect(onClose).toHaveBeenCalled();
  });

  it('does not submit with empty title', () => {
    const onSave = vi.fn();
    
    render(
      <TaskModal
        isOpen={true}
        onClose={vi.fn()}
        onSave={onSave}
      />
    );

    // Try to submit without entering a title
    fireEvent.click(screen.getByTestId('task-save-btn'));

    expect(onSave).not.toHaveBeenCalled();
  });
});
