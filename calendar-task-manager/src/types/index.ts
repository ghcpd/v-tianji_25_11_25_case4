export interface Task {
  id: string;
  title: string;
  description: string;
  date: string; // ISO date string YYYY-MM-DD
  completed: boolean;
  createdAt: string;
}

export interface DayData {
  date: string;
  tasks: Task[];
}

export interface WeeklySummary {
  weekStart: string;
  weekEnd: string;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
}
