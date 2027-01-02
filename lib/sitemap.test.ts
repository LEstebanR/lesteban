import { buildSitemap, pairedBlogPath, sitemapEntry } from './sitemap'
import { describe, expect, test } from 'bun:test'

const EN = 'https://www.lesteban.dev/en'
const ES = 'https://www.lesteban.dev/es'

describe('pairedBlogPath', () => {
  test('returns the other locale when the slug is translated', () => {
    const slugs = new Set(['first-marathon'])
    expect(pairedBlogPath('en', 'first-marathon', slugs)).toBe(
      '/es/blog/first-marathon'
    )
    expect(pairedBlogPath('es', 'first-marathon', slugs)).toBe(
      '/en/blog/first-marathon'
    )
  })

  test('omits the alternate when the translation does not exist', () => {
    expect(pairedBlogPath('en', 'only-en', new Set(['other']))).toBeUndefined()
  })
})

describe('sitemapEntry', () => {
  test('omits lastmod and points x-default at the only url', () => {
    const entry = sitemapEntry({
      lang: 'es',
      path: '/es/blog/solo',
      changeFrequency: 'monthly',
      priority: 0.6,
    })
    expect(entry.lastModified).toBeUndefined()
    expect(entry.alternates?.languages).toEqual({
      es: 'https://www.lesteban.dev/es/blog/solo',
      'x-default': 'https://www.lesteban.dev/es/blog/solo',
    })
  })
})

describe('buildSitemap', () => {
  test('uses real post dates and reciprocal hreflang, and skips home lastmod', async () => {
    const entries = await buildSitemap()
    const byUrl = new Map(entries.map((entry) => [entry.url, entry]))

    const en = byUrl.get(EN)
    const es = byUrl.get(ES)
    expect(en?.lastModified).toBeUndefined()
    expect(es?.lastModified).toBeUndefined()
    expect(en?.alternates?.languages).toEqual({
      en: EN,
      es: ES,
      'x-default': EN,
    })
    expect(es?.alternates?.languages).toEqual({
      es: ES,
      en: EN,
      'x-default': EN,
    })

    const post = byUrl.get(`${EN}/blog/first-marathon`)
    const postEs = byUrl.get(`${ES}/blog/first-marathon`)
    expect(post?.lastModified).toEqual(new Date('2025-11-01'))
    expect(postEs?.lastModified).toEqual(new Date('2025-11-01'))
    expect(
      Math.abs((post?.lastModified as Date).getTime() - Date.now())
    ).toBeGreaterThan(24 * 60 * 60 * 1000)
    expect(post?.alternates?.languages).toEqual({
      en: `${EN}/blog/first-marathon`,
      es: `${ES}/blog/first-marathon`,
      'x-default': `${EN}/blog/first-marathon`,
    })
    expect(postEs?.alternates?.languages?.en).toBe(`${EN}/blog/first-marathon`)
    expect(postEs?.alternates?.languages?.es).toBe(`${ES}/blog/first-marathon`)

    for (const section of ['projects', 'apps']) {
      const entry = byUrl.get(`${ES}/${section}`)
      expect(entry?.lastModified).toBeUndefined()
      expect(entry?.alternates?.languages).toEqual({
        es: `${ES}/${section}`,
        en: `${EN}/${section}`,
        'x-default': `${EN}/${section}`,
      })
    }

    const blog = byUrl.get(`${EN}/blog`)
    expect(blog?.lastModified).toEqual(new Date('2027-01-02'))
    expect(blog?.alternates?.languages?.es).toBe(`${ES}/blog`)
  })
})
