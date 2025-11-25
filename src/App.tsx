import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Calendar } from './components/Calendar';
import { TaskList } from './components/TaskList';
import { WeeklySummary } from './components/WeeklySummary';
import { useTasks } from './hooks/useTasks';
import { calculateWeeklySummary } from './utils/summaryUtils';
import { addDays, subDays } from 'date-fns';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { tasks, addTask, updateTask, deleteTask, moveTask, toggleTask } = useTasks();
  const weeklySummary = calculateWeeklySummary(tasks, currentDate);

  const handlePreviousWeek = () => {
    setCurrentDate((prev) => subDays(prev, 7));
  };

  const handleNextWeek = () => {
    setCurrentDate((prev) => addDays(prev, 7));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">📅 Calendar & Task Manager</h1>
          <div className="app-controls">
            <button
              onClick={handlePreviousWeek}
              className="nav-btn"
              data-testid="prev-week-btn"
            >
              ← Previous Week
            </button>
            <button
              onClick={handleToday}
              className="nav-btn today-btn"
              data-testid="today-btn"
            >
              Today
            </button>
            <button
              onClick={handleNextWeek}
              className="nav-btn"
              data-testid="next-week-btn"
            >
              Next Week →
            </button>
          </div>
        </header>

        <main className="app-main">
          <WeeklySummary summary={weeklySummary} />
          <TaskList onAddTask={addTask} />
          <Calendar
            currentDate={currentDate}
            tasks={tasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onMoveTask={moveTask}
          />
        </main>
      </div>
    </DndProvider>
  );
}

export default App;

