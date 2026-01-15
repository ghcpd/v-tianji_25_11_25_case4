import React from 'react';
import { useDrag } from 'react-dnd';
import { Task as TaskType } from '../types';
import './Task.css';

interface TaskProps {
  task: TaskType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const Task: React.FC<TaskProps> = ({ task, onToggle, onDelete }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'task',
    item: { id: task.id, date: task.date },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`task ${task.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
      data-testid={`task-${task.id}`}
    >
      <div className="task-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          data-testid={`task-checkbox-${task.id}`}
          aria-label={`Mark task ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <h3 className="task-title">{task.title}</h3>
        <button
          className="task-delete"
          onClick={() => onDelete(task.id)}
          data-testid={`task-delete-${task.id}`}
          aria-label={`Delete task ${task.title}`}
        >
          ×
        </button>
      </div>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
    </div>
  );
};

