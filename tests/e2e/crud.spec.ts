import { expect, test, type Page } from '@playwright/test'

async function signIn(page: Page) {
  await page.goto('/login')
  await page.getByLabel('Email').fill('michael@dachcourierservices.co.uk')
  await page.getByLabel('Password', { exact: true }).fill('temporary-password')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('button', { name: /Michael Shekwolo/i })).toBeVisible()
}

test.beforeEach(async ({ page }) => {
  await signIn(page)
})

test('shipments can be created, edited, and deleted', async ({ page }) => {
  await page.goto('/bookings')
  await page.getByRole('button', { name: 'Create shipment' }).click()
  await page.getByLabel('Reference').fill('DACH-CRUD-1')
  await page.getByLabel('Customer').fill('CRUD Customer')
  await page.getByLabel('Route').fill('London to York')
  await page.getByLabel('Status').selectOption('assigned')
  await page.getByLabel('Driver').fill('CRUD Driver')
  await page.getByLabel('Service').fill('Same Day')
  await page.getByRole('spinbutton', { name: 'Value' }).fill('55')
  await page.locator('form').getByRole('button', { name: 'Create shipment' }).click()

  const row = page.getByRole('row').filter({ hasText: 'DACH-CRUD-1' })
  await expect(row).toContainText('London to York')
  await row.getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Status').selectOption('delivered')
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(row).toContainText('Arrived')

  await row.getByRole('button', { name: 'Delete' }).click()
  await page.getByRole('button', { name: 'Delete shipment' }).click()
  await expect(page.getByText('DACH-CRUD-1')).toHaveCount(0)
})

test('customers can be created, edited, and deleted', async ({ page }) => {
  await page.goto('/customers')
  await page.getByRole('button', { name: 'Add customer' }).click()
  await page.getByLabel('Name').fill('CRUD Customer')
  await page.getByLabel('Company').fill('CRUD Logistics')
  await page.getByLabel('Email').fill('crud@example.com')
  await page.getByLabel('Bookings').fill('3')
  await page.getByLabel('Spend').fill('120')
  await page.getByRole('button', { name: 'Create customer' }).click()

  const row = page.getByRole('row').filter({ hasText: 'CRUD Customer' })
  await expect(row).toContainText('CRUD Logistics')
  await row.getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Company').fill('Updated Logistics')
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(row).toContainText('Updated Logistics')

  await row.getByRole('button', { name: 'Delete' }).click()
  await page.getByRole('button', { name: 'Delete customer' }).click()
  await expect(page.getByText('CRUD Customer')).toHaveCount(0)
})

test('drivers can be created, edited, and deleted', async ({ page }) => {
  await page.goto('/drivers')
  await page.getByRole('button', { name: 'Add driver' }).click()
  await page.getByLabel('Name').fill('CRUD Driver')
  await page.getByLabel('Area').fill('North East')
  await page.getByLabel('Status').selectOption('available')
  await page.getByLabel('Vehicle').fill('Cargo bike')
  await page.getByRole('button', { name: 'Create driver' }).click()

  const row = page.getByRole('row').filter({ hasText: 'CRUD Driver' })
  await expect(row).toContainText('Cargo bike')
  await row.getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Status').selectOption('offline')
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(row).toContainText('offline')

  await row.getByRole('button', { name: 'Delete' }).click()
  await page.getByRole('button', { name: 'Delete driver' }).click()
  await expect(page.getByText('CRUD Driver')).toHaveCount(0)
})

test('services can be created, edited, and deleted', async ({ page }) => {
  await page.goto('/services')
  await page.getByRole('button', { name: 'Add service' }).click()
  await page.getByLabel('Name').fill('CRUD Service')
  await page.getByLabel('Base price').fill('32')
  await page.getByLabel('SLA').fill('Two business days')
  await page.getByLabel('Status').selectOption('true')
  await page.getByRole('button', { name: 'Create service' }).click()

  const row = page.getByRole('row').filter({ hasText: 'CRUD Service' })
  await expect(row).toContainText('Two business days')
  await row.getByRole('button', { name: 'Edit' }).click()
  await page.getByLabel('Status').selectOption('false')
  await page.getByRole('button', { name: 'Save changes' }).click()
  await expect(row).toContainText('Paused')

  await row.getByRole('button', { name: 'Delete' }).click()
  await page.getByRole('button', { name: 'Delete service' }).click()
  await expect(page.getByText('CRUD Service')).toHaveCount(0)
})
