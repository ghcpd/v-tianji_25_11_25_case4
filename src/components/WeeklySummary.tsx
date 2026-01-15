import React from 'react';
import { WeeklySummary as WeeklySummaryType } from '../types';
import { formatDate } from '../utils/dateUtils';
import './WeeklySummary.css';

interface WeeklySummaryProps {
  summary: WeeklySummaryType;
}

export const WeeklySummary: React.FC<WeeklySummaryProps> = ({ summary }) => {
  const completionRate =
    summary.totalTasks > 0
      ? Math.round((summary.completedTasks / summary.totalTasks) * 100)
      : 0;

  return (
    <div className="weekly-summary" data-testid="weekly-summary">
      <h2 className="summary-title">Weekly Summary</h2>
      <div className="summary-date-range">
        {formatDate(summary.weekStart)} - {formatDate(summary.weekEnd)}
      </div>
      <div className="summary-stats">
        <div className="stat-item">
          <div className="stat-value">{summary.totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-item completed">
          <div className="stat-value">{summary.completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item pending">
          <div className="stat-value">{summary.pendingTasks}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-item rate">
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>
      <div className="summary-progress">
        <div
          className="summary-progress-bar"
          style={{ width: `${completionRate}%` }}
          data-testid="progress-bar"
        />
      </div>
    </div>
  );
};

