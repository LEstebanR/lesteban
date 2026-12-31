import { expect, test } from '@playwright/test'

for (const [lang, open] of [
  ['en', 'Open Hoy también'],
  ['es', 'Abrir Hoy también'],
] as const) {
  test(`/${lang}/apps links to the app in the same language`, async ({
    page,
  }) => {
    await page.goto(`/${lang}/apps`)
    await expect(page.locator('main h1')).toHaveText('Apps')
    await expect(page.getByRole('link', { name: open })).toHaveAttribute(
      'href',
      `https://habitos.lesteban.dev/${lang}`
    )
    // One screenshot per theme, only the current one visible
    await expect(page.locator('main img:visible')).toHaveCount(1)

    const base = 'https://www.lesteban.dev'
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${base}/${lang}/apps`
    )
    for (const [hreflang, target] of [
      ['en', 'en'],
      ['es', 'es'],
      ['x-default', 'en'],
    ]) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)
      ).toHaveAttribute('href', `${base}/${target}/apps`)
    }
  })

  test(`/${lang} shows the apps block and reaches the apps page`, async ({
    page,
  }) => {
    await page.goto(`/${lang}`)
    await expect(page.getByRole('link', { name: open })).toBeVisible()
    await page.locator('header').getByRole('link', { name: 'Apps' }).click()
    await expect(page).toHaveURL(`/${lang}/apps`)
  })
}
