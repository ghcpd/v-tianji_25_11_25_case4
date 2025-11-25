import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskList } from './TaskList';

describe('TaskList', () => {
  it('should render form', () => {
    render(<TaskList onAddTask={vi.fn()} />);

    expect(screen.getByText('Add New Task')).toBeInTheDocument();
    expect(screen.getByTestId('task-title-input')).toBeInTheDocument();
    expect(screen.getByTestId('task-description-input')).toBeInTheDocument();
    expect(screen.getByTestId('task-date-input')).toBeInTheDocument();
    expect(screen.getByTestId('task-submit-btn')).toBeInTheDocument();
  });

  it('should submit new task', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(<TaskList onAddTask={onAddTask} />);

    const titleInput = screen.getByTestId('task-title-input');
    const descriptionInput = screen.getByTestId('task-description-input');
    const submitBtn = screen.getByTestId('task-submit-btn');

    await user.type(titleInput, 'New Task');
    await user.type(descriptionInput, 'Task Description');
    await user.click(submitBtn);

    await waitFor(() => {
      expect(onAddTask).toHaveBeenCalledWith({
        title: 'New Task',
        description: 'Task Description',
        date: expect.any(String),
        completed: false,
      });
    });
  });

  it('should clear form after submission', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(<TaskList onAddTask={onAddTask} />);

    const titleInput = screen.getByTestId('task-title-input') as HTMLInputElement;
    const submitBtn = screen.getByTestId('task-submit-btn');

    await user.type(titleInput, 'New Task');
    await user.click(submitBtn);

    await waitFor(() => {
      expect(titleInput.value).toBe('');
    });
  });

  it('should require title', async () => {
    const user = userEvent.setup();
    render(<TaskList onAddTask={vi.fn()} />);

    const titleInput = screen.getByTestId('task-title-input');
    const submitBtn = screen.getByTestId('task-submit-btn');

    expect(titleInput).toBeRequired();
  });
});

