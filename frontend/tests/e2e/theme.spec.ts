import { test, expect } from './fixtures'
import { DashboardPage } from './pages/DashboardPage'

test('follows the OS theme, including a change while open', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  const dashboard = new DashboardPage(page)
  await dashboard.goto()
  await expect(page.locator('html')).not.toContainClass('dark')

  // no reload: the app should react to the OS switching live
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toContainClass('dark')
})

test('picking Dark overrides a light OS and survives a reload', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  const dashboard = new DashboardPage(page)
  await dashboard.goto()

  await dashboard.pickTheme('Dark')
  await expect(page.locator('html')).toContainClass('dark')
  await page.reload()
  await expect(page.locator('html')).toContainClass('dark')
})

test('picking Light overrides a dark OS and survives a reload', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  const dashboard = new DashboardPage(page)
  await dashboard.goto()

  await dashboard.pickTheme('Light')
  await expect(page.locator('html')).not.toContainClass('dark')
  await page.reload()
  await expect(page.locator('html')).not.toContainClass('dark')
})
