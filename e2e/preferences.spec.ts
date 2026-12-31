import { type Page, expect, test } from '@playwright/test'

const html = (page: Page) => page.locator('html')
const cookie = async (page: Page, name: string) =>
  (await page.context().cookies()).find((c) => c.name === name)

/** Records the theme class as <body> starts, before anything is painted. */
async function recordFirstTheme(page: Page) {
  await page.addInitScript(() => {
    const seen: string[] = []
    ;(window as unknown as { seen: string[] }).seen = seen
    const tick = () => {
      if (document.body)
        seen.push(
          document.documentElement.classList.contains('light')
            ? 'light'
            : 'dark'
        )
      if (seen.length < 20) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

test.describe('Shared theme', () => {
  test('defaults to dark and writes no cookie by itself', async ({ page }) => {
    await page.goto('/en')
    await expect(html(page)).toHaveClass(/dark/)
    expect(await cookie(page, 'le_theme')).toBeUndefined()
    expect(await cookie(page, 'le_lang')).toBeUndefined()
  })

  test('the cookie beats localStorage from the first frame', async ({
    page,
    baseURL,
  }) => {
    await page
      .context()
      .addCookies([{ name: 'le_theme', value: 'light', url: baseURL }])
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
    await recordFirstTheme(page)
    await page.goto('/en')
    await expect(html(page)).toHaveClass(/light/)
    await page.waitForFunction(
      () => (window as unknown as { seen: string[] }).seen.length >= 20
    )
    const seen = await page.evaluate(
      () => (window as unknown as { seen: string[] }).seen
    )
    expect(new Set(seen)).toEqual(new Set(['light']))
  })

  test('the toggle saves the choice, also from "system"', async ({
    page,
    baseURL,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page
      .context()
      .addCookies([{ name: 'le_theme', value: 'system', url: baseURL }])
    await page.goto('/en')
    await expect(html(page)).toHaveClass(/light/)
    await page.getByRole('button', { name: 'Toggle theme' }).click()
    await expect(html(page)).toHaveClass(/dark/)
    expect((await cookie(page, 'le_theme'))?.value).toBe('dark')
  })

  test('picks up a change made elsewhere when the tab returns', async ({
    page,
    baseURL,
  }) => {
    await page.goto('/en')
    await expect(html(page)).toHaveClass(/dark/)
    await page
      .context()
      .addCookies([{ name: 'le_theme', value: 'light', url: baseURL }])
    await page.evaluate(() =>
      document.dispatchEvent(new Event('visibilitychange'))
    )
    await expect(html(page)).toHaveClass(/light/)
  })
})

test.describe('Shared language', () => {
  test('choosing a language decides where bare paths go', async ({ page }) => {
    await page.goto('/en')
    await page.getByRole('button', { name: 'Switch to Spanish' }).click()
    await expect(page).toHaveURL('/es')
    expect((await cookie(page, 'le_lang'))?.value).toBe('es')

    for (const path of ['', '/apps', '/blog']) {
      await page.goto(path || '/')
      await expect(page).toHaveURL(`/es${path}`)
    }
    // The URL still wins
    await page.goto('/en')
    await expect(page).toHaveURL('/en')
  })

  test('bare paths redirect temporarily', async ({ request }) => {
    const res = await request.get('/apps', { maxRedirects: 0 })
    expect(res.status()).toBe(307)
  })
})

test.describe('Mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('offers only the inactive theme and language, and saves them', async ({
    page,
  }) => {
    const item = (name: string) => page.getByRole('menuitem', { name })
    await page.goto('/en')
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(item('Light')).toBeVisible()
    await expect(item('Dark')).toHaveCount(0)
    await expect(item('English')).toHaveCount(0)
    await item('Light').click()
    await expect(html(page)).toHaveClass(/light/)
    expect((await cookie(page, 'le_theme'))?.value).toBe('light')

    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(item('Dark')).toBeVisible()
    await expect(item('Light')).toHaveCount(0)
    await item('Español').click()
    await expect(page).toHaveURL('/es')
    expect((await cookie(page, 'le_lang'))?.value).toBe('es')
    await expect(html(page)).toHaveClass(/light/)
  })
})
