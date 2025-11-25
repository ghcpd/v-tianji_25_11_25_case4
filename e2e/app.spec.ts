import { test, expect } from '@playwright/test';

test.describe('Calendar & Task Manager E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load app and display title', async ({ page }) => {
    await expect(page.getByText('📅 Calendar & Task Manager')).toBeVisible();
  });

  test('should display weekly summary', async ({ page }) => {
    await expect(page.getByTestId('weekly-summary')).toBeVisible();
    await expect(page.getByText('Weekly Summary')).toBeVisible();
  });

  test('should add new task', async ({ page }) => {
    const titleInput = page.getByTestId('task-title-input');
    const descriptionInput = page.getByTestId('task-description-input');
    const submitBtn = page.getByTestId('task-submit-btn');

    await titleInput.fill('E2E Test Task');
    await descriptionInput.fill('This is an E2E test task');
    await submitBtn.click();

    // Use more specific locator, locate heading by role
    await expect(page.getByRole('heading', { name: 'E2E Test Task' })).toBeVisible();
  });

  test('should mark task as completed', async ({ page }) => {
    // Add a task first
    await page.getByTestId('task-title-input').fill('Task to Complete');
    await page.getByTestId('task-submit-btn').click();

    // Wait for task to appear
    await expect(page.getByRole('heading', { name: 'Task to Complete' })).toBeVisible();

    // Find and click the task checkbox
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.click();

    // Verify task is marked as completed (should have completed class or style change)
    await expect(checkbox).toBeChecked();
  });

  test('should delete task', async ({ page }) => {
    // Add a task first
    await page.getByTestId('task-title-input').fill('Task to Delete');
    await page.getByTestId('task-submit-btn').click();

    // Wait for task to appear
    await expect(page.getByRole('heading', { name: 'Task to Delete' })).toBeVisible();

    // Find and click delete button
    const deleteBtn = page.locator('[data-testid^="task-delete-"]').first();
    await deleteBtn.click();

    // Verify task is deleted
    await expect(page.getByRole('heading', { name: 'Task to Delete' })).not.toBeVisible();
  });

  test('should navigate to previous and next week', async ({ page }) => {
    const prevBtn = page.getByTestId('prev-week-btn');
    const nextBtn = page.getByTestId('next-week-btn');
    const todayBtn = page.getByTestId('today-btn');

    await expect(prevBtn).toBeVisible();
    await expect(nextBtn).toBeVisible();
    await expect(todayBtn).toBeVisible();

    await nextBtn.click();
    await prevBtn.click();
    await todayBtn.click();
  });

  test('should display calendar', async ({ page }) => {
    await expect(page.getByTestId('calendar')).toBeVisible();
  });

  test('should be able to drag task to different date', async ({ page }) => {
    // Add a task
    await page.getByTestId('task-title-input').fill('Draggable Task');
    await page.getByTestId('task-submit-btn').click();

    // Wait for task to appear
    await expect(page.getByRole('heading', { name: 'Draggable Task' })).toBeVisible();

    // Find task element and target date column
    const task = page.locator('[data-testid^="task-"]').first();
    const dayColumns = page.locator('[data-testid^="day-column-"]');

    // Get first and second date columns
    const firstColumn = dayColumns.first();
    const secondColumn = dayColumns.nth(1);

    // Perform drag operation
    await task.dragTo(secondColumn);

    // Verify task is moved to new position (may need to wait a bit)
    await page.waitForTimeout(500);
  });
});

