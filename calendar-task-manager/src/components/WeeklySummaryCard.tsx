import type { WeeklySummary } from '../types';
import './WeeklySummaryCard.css';

interface WeeklySummaryCardProps {
  summary: WeeklySummary;
}

export function WeeklySummaryCard({ summary }: WeeklySummaryCardProps) {
  return (
    <div className="weekly-summary" data-testid="weekly-summary">
      <h3>📊 Weekly Summary</h3>
      <div className="summary-grid">
        <div className="summary-item">
          <span className="summary-value">{summary.totalTasks}</span>
          <span className="summary-label">Total Tasks</span>
        </div>
        <div className="summary-item completed">
          <span className="summary-value">{summary.completedTasks}</span>
          <span className="summary-label">Completed</span>
        </div>
        <div className="summary-item pending">
          <span className="summary-value">{summary.pendingTasks}</span>
          <span className="summary-label">Pending</span>
        </div>
        <div className="summary-item rate">
          <span className="summary-value">{summary.completionRate}%</span>
          <span className="summary-label">Completion Rate</span>
        </div>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${summary.completionRate}%` }}
          data-testid="progress-bar"
        />
      </div>
    </div>
  );
}
