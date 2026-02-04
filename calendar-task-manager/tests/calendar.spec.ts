import { expect, test } from '@playwright/test'

test('planner supports adding, dragging, and completing tasks', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText(/Calendar & tasks/i)).toBeVisible()

  await page.getByLabel(/add task/i).fill('Playwright task')
  await page.getByRole('button', { name: /add/i }).click()

  const newTask = page
    .locator('[data-drop-target="backlog"] .task-card')
    .filter({ hasText: 'Playwright task' })
  await expect(newTask).toBeVisible()

  const firstDayIso = await page.evaluate(() => {
    const target = Array.from(
      document.querySelectorAll<HTMLElement>('[data-drop-target]')
    ).find((el) => el.dataset.dropTarget && el.dataset.dropTarget !== 'backlog')
    return target?.dataset.dropTarget ?? ''
  })

  expect(firstDayIso).not.toBe('')
  const dayColumn = page.locator(`[data-drop-target="${firstDayIso}"]`)
  const dataTransfer = await page.evaluateHandle(() => new DataTransfer())
  await newTask.dispatchEvent('dragstart', { dataTransfer })
  await dayColumn.dispatchEvent('dragover', { dataTransfer })
  await dayColumn.dispatchEvent('drop', { dataTransfer })

  const movedTask = page
    .locator(`[data-drop-target="${firstDayIso}"] .task-card`)
    .filter({ hasText: 'Playwright task' })
  await expect(movedTask).toBeVisible()

  const checkbox = movedTask.getByRole('checkbox')
  await checkbox.check()
  await expect(movedTask).toHaveClass(/task-card--done/)
})
