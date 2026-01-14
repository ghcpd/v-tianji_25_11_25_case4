import { test, expect } from '@playwright/test';

test.describe('Calendar & Task Manager E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    // Wait for the calendar to fully load
    await page.waitForSelector('[data-testid="calendar-grid"]', { timeout: 10000 });
  });

  test('should display the calendar header', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Calendar & Task Manager');
    await expect(page.getByTestId('calendar-grid')).toBeVisible();
  });

  test('should display weekly summary', async ({ page }) => {
    await expect(page.getByTestId('weekly-summary')).toBeVisible();
    await expect(page.getByText('Weekly Summary')).toBeVisible();
    await expect(page.getByText('Total Tasks')).toBeVisible();
    await expect(page.getByText('Completed')).toBeVisible();
    await expect(page.getByText('Pending')).toBeVisible();
    await expect(page.getByText('Completion Rate')).toBeVisible();
  });

  test('should navigate between months', async ({ page }) => {
    const currentDate = new Date();
    const currentMonth = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    // Verify current month is displayed (use more specific selector)
    await expect(page.locator('.month-year h2')).toContainText(currentMonth);
    
    // Navigate to previous month
    await page.getByTestId('prev-month').click();
    const prevDate = new Date(currentDate);
    prevDate.setMonth(prevDate.getMonth() - 1);
    const prevMonth = prevDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.locator('.month-year h2')).toContainText(prevMonth);
    
    // Navigate to next month twice (back to current, then to next)
    await page.getByTestId('next-month').click();
    await page.getByTestId('next-month').click();
    const nextDate = new Date(currentDate);
    nextDate.setMonth(nextDate.getMonth() + 1);
    const nextMonth = nextDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.locator('.month-year h2')).toContainText(nextMonth);
  });

  test('should return to current month when Today button is clicked', async ({ page }) => {
    // Navigate away
    await page.getByTestId('prev-month').click();
    await page.getByTestId('prev-month').click();
    
    // Click Today
    await page.getByTestId('today-btn').click();
    
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.locator('.month-year h2')).toContainText(currentMonth);
  });

  test('should create a new task', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Click add task button for today
    await page.getByTestId(`add-task-${today}`).click();
    
    // Fill in the form
    await expect(page.getByTestId('task-modal')).toBeVisible();
    await page.getByTestId('task-title-input').fill('My Test Task');
    await page.getByTestId('task-description-input').fill('This is a test description');
    
    // Submit
    await page.getByTestId('task-save-btn').click();
    
    // Verify task appears
    await expect(page.getByTestId('task-modal')).not.toBeVisible();
    await expect(page.getByText('My Test Task')).toBeVisible();
    await expect(page.getByText('This is a test description')).toBeVisible();
  });

  test('should mark a task as complete', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Create a task first
    await page.getByTestId(`add-task-${today}`).click();
    await page.getByTestId('task-title-input').fill('Task to Complete');
    await page.getByTestId('task-save-btn').click();
    
    // Wait for task to appear and get its ID
    await expect(page.getByText('Task to Complete')).toBeVisible();
    
    // Find and click the checkbox label (click on the checkmark which is visible)
    const checkboxLabel = page.locator('.checkbox-container').first();
    await checkboxLabel.click();
    
    // Verify the task card has completed class
    const taskCard = page.locator('.task-card').first();
    await expect(taskCard).toHaveClass(/completed/);
  });

  test('should delete a task', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Create a task first
    await page.getByTestId(`add-task-${today}`).click();
    await page.getByTestId('task-title-input').fill('Task to Delete');
    await page.getByTestId('task-save-btn').click();
    
    // Wait for task to appear
    await expect(page.getByText('Task to Delete')).toBeVisible();
    
    // Find and click the delete button (hover to show actions)
    const taskCard = page.locator('.task-card').first();
    await taskCard.hover();
    const deleteBtn = page.locator('.delete-btn').first();
    await deleteBtn.click();
    
    // Verify task is gone
    await expect(page.getByText('Task to Delete')).not.toBeVisible();
  });

  test('should edit an existing task', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Create a task first
    await page.getByTestId(`add-task-${today}`).click();
    await page.getByTestId('task-title-input').fill('Original Title');
    await page.getByTestId('task-save-btn').click();
    
    // Wait for task to appear
    await expect(page.getByText('Original Title')).toBeVisible();
    
    // Click edit button (hover to show actions)
    const taskCard = page.locator('.task-card').first();
    await taskCard.hover();
    const editBtn = page.locator('.edit-btn').first();
    await editBtn.click();
    
    // Update the title
    await expect(page.getByTestId('task-modal')).toBeVisible();
    await expect(page.getByText('Edit Task')).toBeVisible();
    await page.getByTestId('task-title-input').clear();
    await page.getByTestId('task-title-input').fill('Updated Title');
    await page.getByTestId('task-save-btn').click();
    
    // Verify updated task
    await expect(page.getByText('Updated Title')).toBeVisible();
    await expect(page.getByText('Original Title')).not.toBeVisible();
  });

  test('should update weekly summary when tasks are added', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check initial total is 0
    const summaryItems = page.locator('.summary-value');
    await expect(summaryItems.first()).toContainText('0');
    
    // Add a task
    await page.getByTestId(`add-task-${today}`).click();
    await page.getByTestId('task-title-input').fill('Summary Test Task');
    await page.getByTestId('task-save-btn').click();
    
    // Check summary updated
    await expect(summaryItems.first()).toContainText('1');
  });

  test('should close modal when clicking cancel', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Open modal
    await page.getByTestId(`add-task-${today}`).click();
    await expect(page.getByTestId('task-modal')).toBeVisible();
    
    // Click cancel
    await page.getByRole('button', { name: 'Cancel' }).click();
    
    // Modal should be closed
    await expect(page.getByTestId('task-modal')).not.toBeVisible();
  });

  test('should close modal when clicking close button', async ({ page }) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Open modal
    await page.getByTestId(`add-task-${today}`).click();
    await expect(page.getByTestId('task-modal')).toBeVisible();
    
    // Click close button
    await page.getByTestId('modal-close').click();
    
    // Modal should be closed
    await expect(page.getByTestId('task-modal')).not.toBeVisible();
  });
});
