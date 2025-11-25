import React, { useState } from 'react';
import { Task as TaskType } from '../types';
import './TaskList.css';

interface TaskListProps {
  onAddTask: (task: Omit<TaskType, 'id' | 'createdAt'>) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask({
        title: title.trim(),
        description: description.trim() || undefined,
        date,
        completed: false,
      });
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div className="task-list" data-testid="task-list">
      <h2 className="task-list-title">Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="task-input"
          data-testid="task-title-input"
          required
        />
        <textarea
          placeholder="Task Description (Optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="task-textarea"
          data-testid="task-description-input"
          rows={3}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="task-date-input"
          data-testid="task-date-input"
          required
        />
        <button type="submit" className="task-submit-btn" data-testid="task-submit-btn">
          Add Task
        </button>
      </form>
    </div>
  );
};

