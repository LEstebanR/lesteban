import { expect, test } from '@playwright/test'

test('the footer year follows the calendar without a new deploy', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.clock.setFixedTime(new Date('2040-06-15T12:00:00Z'))
  await page.goto('/en')
  await expect(page.locator('footer')).toContainText('© 2040')
  // The static HTML has the build year, so this must not break hydration
  expect(errors).toEqual([])
})
