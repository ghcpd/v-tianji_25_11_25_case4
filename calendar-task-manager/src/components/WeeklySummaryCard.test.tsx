import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeeklySummaryCard } from '../components/WeeklySummaryCard';
import type { WeeklySummary } from '../types';

const mockSummary: WeeklySummary = {
  weekStart: '2025-01-12',
  weekEnd: '2025-01-18',
  totalTasks: 10,
  completedTasks: 6,
  pendingTasks: 4,
  completionRate: 60,
};

describe('WeeklySummaryCard', () => {
  it('renders the weekly summary title', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    expect(screen.getByText('📊 Weekly Summary')).toBeInTheDocument();
  });

  it('displays total tasks', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('Total Tasks')).toBeInTheDocument();
  });

  it('displays completed tasks', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('displays pending tasks', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('displays completion rate', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByText('Completion Rate')).toBeInTheDocument();
  });

  it('has correct progress bar width', () => {
    render(<WeeklySummaryCard summary={mockSummary} />);
    const progressBar = screen.getByTestId('progress-bar');
    expect(progressBar).toHaveStyle({ width: '60%' });
  });

  it('handles zero tasks gracefully', () => {
    const zeroSummary: WeeklySummary = {
      weekStart: '2025-01-12',
      weekEnd: '2025-01-18',
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
      completionRate: 0,
    };

    render(<WeeklySummaryCard summary={zeroSummary} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });
});
