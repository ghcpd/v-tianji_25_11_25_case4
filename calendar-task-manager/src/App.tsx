import { useMemo, useState } from 'react'
import './App.css'

type TaskStatus = 'todo' | 'done'

type Task = {
  id: string
  title: string
  status: TaskStatus
  day: string | null // ISO date (yyyy-mm-dd) or null for backlog
}

const weekdayFormat = new Intl.DateTimeFormat('en', {
  weekday: 'short',
})

const longDateFormat = new Intl.DateTimeFormat('en', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
})

const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Wireframe dashboard concepts',
    status: 'todo',
    day: null,
  },
  {
    id: 'task-2',
    title: 'Plan sprint timeline with team',
    status: 'todo',
    day: null,
  },
  {
    id: 'task-3',
    title: 'Ship docs updates',
    status: 'done',
    day: null,
  },
  {
    id: 'task-4',
    title: 'QA weekly release',
    status: 'todo',
    day: null,
  },
]

const startOfWeek = (date: Date) => {
  const copy = new Date(date)
  const day = copy.getDay()
  const diff = (day + 6) % 7 // Monday as start
  copy.setDate(copy.getDate() - diff)
  copy.setHours(0, 0, 0, 0)
  return copy
}

const iso = (date: Date) => date.toISOString().split('T')[0]

const generateWeek = (anchor: Date) => {
  const start = startOfWeek(anchor)
  return Array.from({ length: 7 }, (_, index) => {
    const dayDate = new Date(start)
    dayDate.setDate(start.getDate() + index)
    return {
      label: weekdayFormat.format(dayDate),
      detail: longDateFormat.format(dayDate),
      iso: iso(dayDate),
    }
  })
}

const ProgressBar = ({
  value,
  total,
}: {
  value: number
  total: number
}) => {
  const percent = total === 0 ? 0 : Math.round((value / total) * 100)
  return (
    <div className="progress" aria-label="progress">
      <div className="progress__bar" style={{ width: `${percent}%` }} />
      <span className="progress__label">{percent}%</span>
    </div>
  )
}

const TaskCard = ({
  task,
  onToggle,
}: {
  task: Task
  onToggle: (id: string) => void
}) => (
  <article
    className={`task-card ${task.status === 'done' ? 'task-card--done' : ''}`}
    draggable
    onDragStart={(event) => {
      event.dataTransfer.setData('text/task-id', task.id)
      event.dataTransfer.effectAllowed = 'move'
    }}
    data-testid={`task-${task.id}`}
  >
    <label className="task-card__checkbox">
      <input
        type="checkbox"
        checked={task.status === 'done'}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark ${task.title} as ${
          task.status === 'done' ? 'todo' : 'done'
        }`}
      />
    </label>
    <div className="task-card__body">
      <p>{task.title}</p>
      <span className="pill">
        {task.status === 'done' ? 'Completed' : 'In progress'}
      </span>
    </div>
  </article>
)

const TaskList = ({
  title,
  subtitle,
  day,
  tasks,
  onDrop,
  onToggle,
}: {
  title: string
  subtitle: string
  day: string | null
  tasks: Task[]
  onDrop: (taskId: string) => void
  onToggle: (id: string) => void
}) => {
  const dropZoneId = day ?? 'backlog'

  return (
    <section
      className="column"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        const taskId = event.dataTransfer.getData('text/task-id')
        if (taskId) onDrop(taskId)
      }}
      data-drop-target={dropZoneId}
    >
      <header className="column__header">
        <div>
          <p className="eyebrow">{title}</p>
          <p className="column__subtitle">{subtitle}</p>
        </div>
        <span className="count">{tasks.length}</span>
      </header>
      <div className="column__body">
        {tasks.length === 0 && (
          <div className="empty" aria-label="empty column">
            Drop a task here
          </div>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={onToggle} />
        ))}
      </div>
    </section>
  )
}

function App() {
  const today = useMemo(() => new Date(), [])
  const week = useMemo(() => generateWeek(today), [today])

  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [newTitle, setNewTitle] = useState('')

  const assignTask = (taskId: string, day: string | null) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              day,
            }
          : task
      )
    )
  }

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'done' ? 'todo' : 'done' }
          : task
      )
    )
  }

  const addTask = () => {
    if (!newTitle.trim()) return
    setTasks((prev) => [
      ...prev,
      {
        id: `task-${prev.length + 1}-${Date.now()}`,
        title: newTitle.trim(),
        status: 'todo',
        day: null,
      },
    ])
    setNewTitle('')
  }

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.status === 'done').length
    const byDay = week.map((day) => ({
      ...day,
      count: tasks.filter((task) => task.day === day.iso).length,
      done: tasks.filter(
        (task) => task.day === day.iso && task.status === 'done'
      ).length,
    }))

    return {
      total,
      done,
      remaining: total - done,
      coverage: byDay.filter((day) => day.count > 0).length,
      byDay,
    }
  }, [tasks, week])

  return (
    <div className="app">
      <div className="shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Week Planner</p>
            <h1>
              Calendar &amp; tasks for{' '}
              <span className="highlight">
                {longDateFormat.format(startOfWeek(today))}
              </span>
            </h1>
            <p className="muted">
              Drag tasks to any day, track completion, and see your momentum for
              the week at a glance.
            </p>
          </div>
          <div className="stats">
            <div className="stat-card">
              <p className="eyebrow">Completed</p>
              <div className="stat-card__value">
                <span className="number">{stats.done}</span>
                <span className="muted">of {stats.total}</span>
              </div>
              <ProgressBar value={stats.done} total={stats.total} />
            </div>
            <div className="stat-card">
              <p className="eyebrow">Remaining</p>
              <div className="stat-card__value">
                <span className="number">{stats.remaining}</span>
                <span className="muted">tasks</span>
              </div>
            </div>
            <div className="stat-card">
              <p className="eyebrow">Coverage</p>
              <div className="stat-card__value">
                <span className="number">{stats.coverage}</span>
                <span className="muted">days with tasks</span>
              </div>
            </div>
          </div>
        </header>

        <section className="controls">
          <div className="input-group">
            <label htmlFor="new-task">Add task</label>
            <div className="input-row">
              <input
                id="new-task"
                value={newTitle}
                onChange={(event) => setNewTitle(event.target.value)}
                placeholder="Ex: Draft status update"
                onKeyDown={(event) => {
                  if (event.key === 'Enter') addTask()
                }}
              />
              <button type="button" onClick={addTask}>
                Add
              </button>
            </div>
          </div>
          <div className="legend">
            <span className="pill pill--ghost">Drag to assign</span>
            <span className="pill pill--ghost">Click to complete</span>
          </div>
        </section>

        <section className="board">
          <TaskList
            title="Backlog"
            subtitle="Unscheduled tasks"
            tasks={tasks.filter((task) => task.day === null)}
            day={null}
            onDrop={(taskId) => assignTask(taskId, null)}
            onToggle={toggleTask}
          />
          <div className="week">
            {week.map((day) => (
              <TaskList
                key={day.iso}
                title={day.detail}
                subtitle="Drop tasks here"
                tasks={tasks.filter((task) => task.day === day.iso)}
                day={day.iso}
                onDrop={(taskId) => assignTask(taskId, day.iso)}
                onToggle={toggleTask}
              />
            ))}
          </div>
        </section>

        <section className="summary">
          <header>
            <div>
              <p className="eyebrow">Weekly Summary</p>
              <h2>Progress by day</h2>
            </div>
            <span className="pill pill--accent">Live</span>
          </header>
          <div className="summary__grid">
            {stats.byDay.map((day) => (
              <div key={day.iso} className="summary__item">
                <div className="summary__label">
                  <span className="eyebrow">{day.label}</span>
                  <span className="muted">{day.detail}</span>
                </div>
                <div className="summary__bar">
                  <div
                    className="summary__bar-fill"
                    style={{
                      width:
                        day.count === 0
                          ? '6%'
                          : `${Math.min(100, (day.done / day.count) * 100)}%`,
                    }}
                  />
                </div>
                <p className="muted">
                  {day.done} of {day.count || 0} done
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
export { startOfWeek, generateWeek }
