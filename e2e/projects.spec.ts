import { expect, test } from '@playwright/test'

for (const [lang, title, home] of [
  ['en', 'Projects', 'Home'],
  ['es', 'Proyectos', 'Inicio'],
] as const) {
  test(`/${lang}/projects lists the projects with screenshots`, async ({
    page,
  }) => {
    await page.goto(`/${lang}/projects`)
    await expect(page.locator('main h1')).toHaveText(title)
    await expect(page.locator('main h2')).toHaveText([
      'Conexory',
      'LESFin',
      'RoadmapCol',
      'UseChangelog',
    ])
    const screenshots = page.locator('main img[src*="projects"]')
    await expect(screenshots).toHaveCount(4)
    for (const screenshot of await screenshots.all()) {
      await screenshot.scrollIntoViewIfNeeded()
      await expect(screenshot).toHaveJSProperty('complete', true)
      await expect(screenshot).not.toHaveJSProperty('naturalWidth', 0)
    }

    const breadcrumb = page.locator('header nav')
    await expect(breadcrumb).toContainText(home)
    await expect(breadcrumb).toContainText(title)

    const base = 'https://www.lesteban.dev'
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${base}/${lang}/projects`
    )
    for (const [hreflang, target] of [
      ['en', 'en'],
      ['es', 'es'],
      ['x-default', 'en'],
    ]) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)
      ).toHaveAttribute('href', `${base}/${target}/projects`)
    }
  })

  test(`/${lang} reaches the projects page from the header`, async ({
    page,
  }) => {
    await page.goto(`/${lang}`)
    await page.locator('header').getByRole('link', { name: title }).click()
    await expect(page).toHaveURL(`/${lang}/projects`)
  })
}
