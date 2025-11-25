import { useDroppable } from '@dnd-kit/core';
import { format, isToday, isSameMonth } from 'date-fns';
import type { Task } from '../types';
import { TaskCard } from './TaskCard';
import './DayCell.css';

interface DayCellProps {
  date: Date;
  tasks: Task[];
  currentMonth: Date;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onAddTask: (date: string) => void;
}

export function DayCell({
  date,
  tasks,
  currentMonth,
  onToggleComplete,
  onDeleteTask,
  onEditTask,
  onAddTask,
}: DayCellProps) {
  const dateStr = format(date, 'yyyy-MM-dd');
  const { isOver, setNodeRef } = useDroppable({
    id: dateStr,
    data: { date: dateStr },
  });

  const isCurrentMonth = isSameMonth(date, currentMonth);
  const today = isToday(date);

  return (
    <div
      ref={setNodeRef}
      className={`day-cell ${!isCurrentMonth ? 'other-month' : ''} ${today ? 'today' : ''} ${isOver ? 'drop-target' : ''}`}
      data-testid={`day-${dateStr}`}
    >
      <div className="day-header">
        <span className={`day-number ${today ? 'today-number' : ''}`}>
          {format(date, 'd')}
        </span>
        <button
          className="add-task-btn"
          onClick={() => onAddTask(dateStr)}
          title="Add task"
          data-testid={`add-task-${dateStr}`}
        >
          +
        </button>
      </div>
      <div className="day-tasks">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onDelete={onDeleteTask}
            onEdit={onEditTask}
          />
        ))}
      </div>
    </div>
  );
}
