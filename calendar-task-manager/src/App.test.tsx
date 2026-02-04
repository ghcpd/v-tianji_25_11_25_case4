import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App, { generateWeek, startOfWeek } from './App'

const createDataTransfer = () => {
  const store = new Map<string, string>()
  return {
    getData: (key: string) => store.get(key) ?? '',
    setData: (key: string, value: string) => {
      store.set(key, value)
    },
    clearData: () => store.clear(),
    dropEffect: 'move',
    effectAllowed: 'move',
    files: [],
    items: [],
    types: [] as string[],
  } as DataTransfer
}

describe('date helpers', () => {
  it('calculates the start of week on Monday', () => {
    const date = new Date('2024-05-15T10:00:00') // Wednesday local time
    const result = startOfWeek(date)
    expect(result.getDay()).toBe(1)
    const expected = new Date(date)
    const diff = (expected.getDay() + 6) % 7
    expected.setDate(expected.getDate() - diff)
    expected.setHours(0, 0, 0, 0)
    expect(result.toDateString()).toBe(expected.toDateString())
  })

  it('generates a 7 day sequence', () => {
    const input = new Date('2024-05-15T10:00:00')
    const week = generateWeek(input)
    expect(week).toHaveLength(7)
    const firstDay = startOfWeek(input)
    expect(week[0].iso).toBe(firstDay.toISOString().slice(0, 10))
    expect(week[6].iso).not.toBe(week[0].iso)
  })
})

describe('Calendar UI', () => {
  it('adds a task to the backlog', async () => {
    const user = userEvent.setup()
    render(<App />)

    const backlog = document.querySelector('[data-drop-target="backlog"]')
    expect(backlog).toBeInTheDocument()
    const initialCards = backlog?.querySelectorAll('.task-card') ?? []

    const input = screen.getByLabelText(/add task/i)
    await user.type(input, 'New task from test')
    await user.click(screen.getByRole('button', { name: /add/i }))

    const updatedCards =
      document.querySelectorAll('[data-drop-target="backlog"] .task-card')
    expect(updatedCards.length).toBe(initialCards.length + 1)
  })

  it('drags a task onto a day column and marks it done', async () => {
    render(<App />)
    const week = generateWeek(new Date())
    const firstDayIso = week[0].iso

    const backlogTask = document.querySelector(
      '[data-drop-target="backlog"] .task-card'
    )
    const dayColumn = document.querySelector(
      `[data-drop-target="${firstDayIso}"]`
    )

    expect(backlogTask).toBeTruthy()
    expect(dayColumn).toBeTruthy()

    const dataTransfer = createDataTransfer()
    fireEvent.dragStart(backlogTask!, { dataTransfer })
    fireEvent.drop(dayColumn!, { dataTransfer })

    const tasksInDay = document.querySelectorAll(
      `[data-drop-target="${firstDayIso}"] .task-card`
    )
    expect(tasksInDay.length).toBeGreaterThan(0)

    const checkbox = within(tasksInDay[0]).getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    fireEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })
})
