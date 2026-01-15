import React from 'react';
import { useDrop } from 'react-dnd';
import { Task as TaskType } from '../types';
import { Task } from './Task';
import { formatDate, getWeekDates, getDayName, getDayNumber, isSameDate } from '../utils/dateUtils';
import './Calendar.css';

interface CalendarProps {
  currentDate: Date;
  tasks: TaskType[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onMoveTask: (taskId: string, newDate: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  currentDate,
  tasks,
  onToggleTask,
  onDeleteTask,
  onMoveTask,
}) => {
  const weekDates = getWeekDates(currentDate);

  return (
    <div className="calendar" data-testid="calendar">
      <div className="calendar-header">
        {weekDates.map((date) => (
          <div key={formatDate(date)} className="calendar-day-header">
            <div className="day-name">{getDayName(date)}</div>
            <div className="day-number">{getDayNumber(date)}</div>
          </div>
        ))}
      </div>
      <div className="calendar-body">
        {weekDates.map((date) => (
          <DayColumn
            key={formatDate(date)}
            date={date}
            tasks={tasks.filter((task) => isSameDate(task.date, date))}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
            onMoveTask={onMoveTask}
          />
        ))}
      </div>
    </div>
  );
};

interface DayColumnProps {
  date: Date;
  tasks: TaskType[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onMoveTask: (taskId: string, newDate: string) => void;
}

const DayColumn: React.FC<DayColumnProps> = ({
  date,
  tasks,
  onToggleTask,
  onDeleteTask,
  onMoveTask,
}) => {
  const dateStr = formatDate(date);
  const isToday = isSameDate(date, new Date());

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'task',
    drop: (item: { id: string; date: string }) => {
      if (item.date !== dateStr) {
        onMoveTask(item.id, dateStr);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`day-column ${isToday ? 'today' : ''} ${isOver ? 'drag-over' : ''}`}
      data-testid={`day-column-${dateStr}`}
    >
      <div className="day-column-content">
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onToggle={onToggleTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

