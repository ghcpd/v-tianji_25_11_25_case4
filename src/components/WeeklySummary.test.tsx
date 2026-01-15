import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeeklySummary } from './WeeklySummary';
import { WeeklySummary as WeeklySummaryType } from '../types';

describe('WeeklySummary', () => {
  const mockSummary: WeeklySummaryType = {
    weekStart: '2024-01-15',
    weekEnd: '2024-01-21',
    totalTasks: 10,
    completedTasks: 7,
    pendingTasks: 3,
  };

  it('should render weekly summary', () => {
    render(<WeeklySummary summary={mockSummary} />);

    expect(screen.getByText('Weekly Summary')).toBeInTheDocument();
    expect(screen.getByText('2024-01-15 - 2024-01-21')).toBeInTheDocument();
  });

  it('should display correct statistics', () => {
    render(<WeeklySummary summary={mockSummary} />);

    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
  });

  it('should display completion rate progress bar', () => {
    render(<WeeklySummary summary={mockSummary} />);

    const progressBar = screen.getByTestId('progress-bar');
    expect(progressBar).toHaveStyle({ width: '70%' });
  });

  it('should handle zero tasks case', () => {
    const emptySummary: WeeklySummaryType = {
      weekStart: '2024-01-15',
      weekEnd: '2024-01-21',
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
    };

    render(<WeeklySummary summary={emptySummary} />);

    expect(screen.getByText('0%')).toBeInTheDocument();
  });
});

