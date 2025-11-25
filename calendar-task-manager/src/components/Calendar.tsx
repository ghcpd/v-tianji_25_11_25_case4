import { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
} from 'date-fns';
import { useTasks } from '../hooks/useTasks';
import { DayCell } from './DayCell';
import { TaskModal } from './TaskModal';
import { WeeklySummaryCard } from './WeeklySummaryCard';
import { TaskCard } from './TaskCard';
import type { Task } from '../types';
import './Calendar.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const {
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    moveTask,
    getTasksForDate,
    getWeeklySummary,
  } = useTasks();

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    })
  );

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentMonth]);

  const weeklySummary = useMemo(() => {
    return getWeeklySummary(currentMonth);
  }, [currentMonth, getWeeklySummary]);

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
  };

  const handleAddTask = (date: string) => {
    setSelectedDate(date);
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setSelectedDate(task.date);
    setIsModalOpen(true);
  };

  const handleSaveTask = (title: string, description: string, date: string) => {
    if (editingTask) {
      updateTask(editingTask.id, { title, description, date });
    } else {
      addTask(title, description, date);
    }
    setEditingTask(null);
  };

  const handleDragStart = (event: { active: { data: { current?: { task?: Task } } } }) => {
    const task = event.active.data.current?.task;
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const newDate = over.id as string;
      moveTask(taskId, newDate);
    }
  };

  return (
    <div className="calendar-container">
      <WeeklySummaryCard summary={weeklySummary} />
      
      <div className="calendar">
        <div className="calendar-header">
          <button 
            className="nav-btn" 
            onClick={handlePrevMonth}
            data-testid="prev-month"
          >
            ‹
          </button>
          <div className="month-year">
            <h2>{format(currentMonth, 'MMMM yyyy')}</h2>
            <button 
              className="today-btn" 
              onClick={handleToday}
              data-testid="today-btn"
            >
              Today
            </button>
          </div>
          <button 
            className="nav-btn" 
            onClick={handleNextMonth}
            data-testid="next-month"
          >
            ›
          </button>
        </div>

        <div className="weekday-header">
          {WEEKDAYS.map(day => (
            <div key={day} className="weekday">
              {day}
            </div>
          ))}
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="calendar-grid" data-testid="calendar-grid">
            {calendarDays.map(day => {
              const dateStr = format(day, 'yyyy-MM-dd');
              return (
                <DayCell
                  key={dateStr}
                  date={day}
                  tasks={getTasksForDate(dateStr)}
                  currentMonth={currentMonth}
                  onToggleComplete={toggleTaskComplete}
                  onDeleteTask={deleteTask}
                  onEditTask={handleEditTask}
                  onAddTask={handleAddTask}
                />
              );
            })}
          </div>
          <DragOverlay>
            {activeTask ? (
              <TaskCard
                task={activeTask}
                onToggleComplete={() => {}}
                onDelete={() => {}}
                onEdit={() => {}}
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        initialDate={selectedDate}
      />
    </div>
  );
}
