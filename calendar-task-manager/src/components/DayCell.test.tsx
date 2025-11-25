import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DayCell } from '../components/DayCell';

// Mock @dnd-kit/core
vi.mock('@dnd-kit/core', () => ({
  useDroppable: () => ({
    isOver: false,
    setNodeRef: vi.fn(),
  }),
  useDraggable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: vi.fn(),
    transform: null,
    isDragging: false,
  }),
}));

const mockDate = new Date('2025-01-15');
const mockCurrentMonth = new Date('2025-01-01');
const mockTasks = [
  {
    id: 'task-1',
    title: 'Task 1',
    description: 'Description 1',
    date: '2025-01-15',
    completed: false,
    createdAt: '2025-01-01T00:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Task 2',
    description: '',
    date: '2025-01-15',
    completed: true,
    createdAt: '2025-01-01T00:00:00.000Z',
  },
];

describe('DayCell', () => {
  it('renders the day number', () => {
    render(
      <DayCell
        date={mockDate}
        tasks={[]}
        currentMonth={mockCurrentMonth}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
        onEditTask={vi.fn()}
        onAddTask={vi.fn()}
      />
    );

    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('renders tasks for the day', () => {
    render(
      <DayCell
        date={mockDate}
        tasks={mockTasks}
        currentMonth={mockCurrentMonth}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
        onEditTask={vi.fn()}
        onAddTask={vi.fn()}
      />
    );

    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  it('calls onAddTask when add button is clicked', () => {
    const onAddTask = vi.fn();
    render(
      <DayCell
        date={mockDate}
        tasks={[]}
        currentMonth={mockCurrentMonth}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
        onEditTask={vi.fn()}
        onAddTask={onAddTask}
      />
    );

    const addButton = screen.getByTestId('add-task-2025-01-15');
    fireEvent.click(addButton);

    expect(onAddTask).toHaveBeenCalledWith('2025-01-15');
  });

  it('applies other-month class for dates outside current month', () => {
    const otherMonthDate = new Date('2025-02-01');
    render(
      <DayCell
        date={otherMonthDate}
        tasks={[]}
        currentMonth={mockCurrentMonth}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
        onEditTask={vi.fn()}
        onAddTask={vi.fn()}
      />
    );

    const dayCell = screen.getByTestId('day-2025-02-01');
    expect(dayCell).toHaveClass('other-month');
  });

  it('applies today class for current date', () => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    render(
      <DayCell
        date={today}
        tasks={[]}
        currentMonth={today}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
        onEditTask={vi.fn()}
        onAddTask={vi.fn()}
      />
    );

    const dayCell = screen.getByTestId(`day-${todayStr}`);
    expect(dayCell).toHaveClass('today');
  });
});
