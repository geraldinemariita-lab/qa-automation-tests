const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/todo-app/index.html');
});

test('todo app loads correctly', async ({ page }) => {
  await expect(page.locator('h1')).toHaveText('My To-Do List');
});

test('can add a task', async ({ page }) => {
  await page.fill('#taskInput', 'Buy groceries');
  await page.click('#addBtn');
  await expect(page.locator('#taskList')).toContainText('Buy groceries');
});
test('can delete a task', async ({ page }) => {
  await page.fill('#taskInput', 'Walk the dog');
  await page.click('#addBtn');
  await expect(page.locator('#taskList')).toContainText('Walk the dog');

  await page.click('#taskList button');
  await expect(page.locator('#taskList')).not.toContainText('Walk the dog');
});
test('does not add empty task', async ({ page }) => {
  await page.click('#addBtn');
  const items = await page.locator('#taskList li').count();
  expect(items).toBe(0);
});