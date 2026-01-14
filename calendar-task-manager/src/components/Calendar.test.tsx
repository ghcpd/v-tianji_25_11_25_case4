import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Calendar } from '../components/Calendar';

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

// Mock @dnd-kit/core
vi.mock('@dnd-kit/core', () => ({
  DndContext: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  DragOverlay: ({ children }: { children: React.ReactNode }) => <>{children}</>,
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
  MouseSensor: class {},
  TouchSensor: class {},
  useSensor: () => ({}),
  useSensors: () => [],
  closestCenter: vi.fn(),
}));

describe('Calendar', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('renders the calendar grid', () => {
    render(<Calendar />);
    expect(screen.getByTestId('calendar-grid')).toBeInTheDocument();
  });

  it('renders weekday headers', () => {
    render(<Calendar />);
    expect(screen.getByText('Sun')).toBeInTheDocument();
    expect(screen.getByText('Mon')).toBeInTheDocument();
    expect(screen.getByText('Tue')).toBeInTheDocument();
    expect(screen.getByText('Wed')).toBeInTheDocument();
    expect(screen.getByText('Thu')).toBeInTheDocument();
    expect(screen.getByText('Fri')).toBeInTheDocument();
    expect(screen.getByText('Sat')).toBeInTheDocument();
  });

  it('renders weekly summary', () => {
    render(<Calendar />);
    expect(screen.getByTestId('weekly-summary')).toBeInTheDocument();
  });

  it('navigates to previous month', () => {
    render(<Calendar />);
    
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    expect(screen.getByText(currentMonth)).toBeInTheDocument();

    const prevButton = screen.getByTestId('prev-month');
    fireEvent.click(prevButton);

    const prevMonth = new Date();
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    const prevMonthText = prevMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    expect(screen.getByText(prevMonthText)).toBeInTheDocument();
  });

  it('navigates to next month', () => {
    render(<Calendar />);

    const nextButton = screen.getByTestId('next-month');
    fireEvent.click(nextButton);

    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const nextMonthText = nextMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    expect(screen.getByText(nextMonthText)).toBeInTheDocument();
  });

  it('returns to today when Today button is clicked', () => {
    render(<Calendar />);

    // Navigate away first
    const nextButton = screen.getByTestId('next-month');
    fireEvent.click(nextButton);
    fireEvent.click(nextButton);

    // Click today
    const todayButton = screen.getByTestId('today-btn');
    fireEvent.click(todayButton);

    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    expect(screen.getByText(currentMonth)).toBeInTheDocument();
  });

  it('opens task modal when add task button is clicked', () => {
    render(<Calendar />);

    const today = new Date().toISOString().split('T')[0];
    const addButton = screen.getByTestId(`add-task-${today}`);
    fireEvent.click(addButton);

    expect(screen.getByTestId('task-modal')).toBeInTheDocument();
    expect(screen.getByText('New Task')).toBeInTheDocument();
  });

  it('creates a new task', () => {
    render(<Calendar />);

    const today = new Date().toISOString().split('T')[0];
    const addButton = screen.getByTestId(`add-task-${today}`);
    fireEvent.click(addButton);

    // Fill in the form
    fireEvent.change(screen.getByTestId('task-title-input'), {
      target: { value: 'Test Task' },
    });

    // Submit
    fireEvent.click(screen.getByTestId('task-save-btn'));

    // Modal should close
    expect(screen.queryByTestId('task-modal')).not.toBeInTheDocument();

    // Task should appear
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });
});
