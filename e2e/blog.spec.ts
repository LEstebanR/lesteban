import { expect, test } from '@playwright/test'

test.describe('Blog', () => {
  test('/en/blog lists posts', async ({ page }) => {
    await page.goto('/en/blog')
    await expect(page).toHaveURL('/en/blog')

    // At least one blog post card should be present
    const cards = page.locator('a[href*="/en/blog/"]')
    await expect(cards.first()).toBeVisible()
  })

  test('/es/blog lists posts', async ({ page }) => {
    await page.goto('/es/blog')
    await expect(page).toHaveURL('/es/blog')

    const cards = page.locator('a[href*="/es/blog/"]')
    await expect(cards.first()).toBeVisible()
  })

  test('clicking a post card navigates to the post', async ({ page }) => {
    await page.goto('/en/blog')

    const firstCard = page.locator('a[href*="/en/blog/"]').first()
    const href = await firstCard.getAttribute('href')
    await firstCard.click()

    await expect(page).toHaveURL(href!)
  })

  test('blog post page renders the title', async ({ page }) => {
    await page.goto('/en/blog/first-marathon')

    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('article')).toBeVisible()
  })

  test('blog post page renders article content', async ({ page }) => {
    await page.goto('/en/blog/first-marathon')

    // Article element with content should be present
    const article = page.locator('article')
    await expect(article).toBeVisible()
    await expect(article).not.toBeEmpty()
  })

  test('blog post has a publication date badge', async ({ page }) => {
    await page.goto('/en/blog/first-marathon')

    // Date badge rendered in the header
    await expect(page.locator('[data-testid="date-badge"]')).toBeVisible()
  })

  for (const [lang, link] of [
    ['en', 'Go to the blog page'],
    ['es', 'Ver la página del blog'],
  ] as const) {
    test(`/${lang} shows the two newest posts and links to the blog`, async ({
      page,
    }) => {
      await page.goto(`/${lang}`)
      const cards = page.locator(`main a[href^="/${lang}/blog/"]`)
      await expect(cards).toHaveCount(2)
      await expect(cards.first()).toHaveAttribute(
        'href',
        `/${lang}/blog/how-to-stay-consistent-with-habits`
      )
      await page.getByRole('link', { name: link }).click()
      await expect(page).toHaveURL(`/${lang}/blog`)
    })
  }
})
