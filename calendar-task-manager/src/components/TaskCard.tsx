import { useDraggable } from '@dnd-kit/core';
import type { Task } from '../types';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export function TaskCard({ task, onToggleComplete, onDelete, onEdit }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: { task },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${task.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
      data-testid={`task-${task.id}`}
    >
      <div className="task-drag-handle" {...listeners} {...attributes}>
        <span className="drag-icon">⋮⋮</span>
      </div>
      <div className="task-content">
        <div className="task-header">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              data-testid={`task-checkbox-${task.id}`}
            />
            <span className="checkmark"></span>
          </label>
          <span className={`task-title ${task.completed ? 'strikethrough' : ''}`}>
            {task.title}
          </span>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>
      <div className="task-actions">
        <button
          className="task-btn edit-btn"
          onClick={() => onEdit(task)}
          title="Edit task"
          data-testid={`task-edit-${task.id}`}
        >
          ✏️
        </button>
        <button
          className="task-btn delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete task"
          data-testid={`task-delete-${task.id}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
