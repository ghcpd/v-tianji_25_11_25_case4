import { Task, WeeklySummary } from '../types';
import { getWeekStart, getWeekEnd, formatDate, isSameDate } from './dateUtils';

export const calculateWeeklySummary = (
  tasks: Task[],
  currentDate: Date
): WeeklySummary => {
  const weekStart = getWeekStart(currentDate);
  const weekEnd = getWeekEnd(currentDate);
  const weekStartStr = formatDate(weekStart);
  const weekEndStr = formatDate(weekEnd);

  const weekTasks = tasks.filter((task) => {
    const taskDate = new Date(task.date);
    return taskDate >= weekStart && taskDate <= weekEnd;
  });

  const completedTasks = weekTasks.filter((task) => task.completed).length;
  const pendingTasks = weekTasks.length - completedTasks;

  return {
    weekStart: weekStartStr,
    weekEnd: weekEndStr,
    totalTasks: weekTasks.length,
    completedTasks,
    pendingTasks,
  };
};

