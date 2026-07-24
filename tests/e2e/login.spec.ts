import { expect, test } from '@playwright/test'

test('admin login page renders', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Staff sign in' })).toBeVisible()
})

test('staff can access profile controls and sign out', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill('michael@dachcourierservices.co.uk')
  await page.getByLabel('Password', { exact: true }).fill('temporary-password')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByRole('button', { name: /Michael Shekwolo/i })).toBeVisible()
  await page.getByRole('button', { name: /Michael Shekwolo/i }).click()
  await expect(page.getByRole('menu')).toBeVisible()
  await page.getByRole('menuitem', { name: 'View profile' }).click()

  await expect(page).toHaveURL(/\/profile$/)
  await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible()

  await page.getByRole('button', { name: /Michael Shekwolo/i }).click()
  await page.getByRole('menuitem', { name: /Sign out/i }).click()

  await expect(page).toHaveURL(/\/login$/)
  await page.goto('/profile')
  await expect(page).toHaveURL(/\/login$/)
})
