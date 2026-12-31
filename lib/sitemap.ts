import type { MetadataRoute } from 'next'

import { contentLastModified, getAllPosts, latestPostDate } from '@/lib/blog'
import { getCanonicalUrl, getLanguageAlternates } from '@/lib/utils'

/** Other-language path for a post slug, when that translation exists. */
export function pairedBlogPath(
  lang: 'en' | 'es',
  slug: string,
  translatedSlugs: ReadonlySet<string>
): string | undefined {
  if (!translatedSlugs.has(slug)) return undefined
  const other = lang === 'en' ? 'es' : 'en'
  return `/${other}/blog/${slug}`
}

export function sitemapEntry({
  lang,
  path,
  alternatePath,
  lastModified,
  changeFrequency,
  priority,
}: {
  lang: 'en' | 'es'
  path: string
  alternatePath?: string
  lastModified?: Date
  changeFrequency: 'weekly' | 'monthly'
  priority: number
}): MetadataRoute.Sitemap[number] {
  const url = getCanonicalUrl(path)
  const alternateUrl = alternatePath
    ? getCanonicalUrl(alternatePath)
    : undefined
  return {
    url,
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
    alternates: {
      languages: getLanguageAlternates(lang, url, alternateUrl),
    },
  }
}

export async function buildSitemap(): Promise<MetadataRoute.Sitemap> {
  const [enPosts, esPosts] = await Promise.all([
    getAllPosts('en'),
    getAllPosts('es'),
  ])
  const enSlugs = new Set(enPosts.map((post) => post.url))
  const esSlugs = new Set(esPosts.map((post) => post.url))
  const enBlogUpdated = latestPostDate(enPosts)
  const esBlogUpdated = latestPostDate(esPosts)

  // Home has no content date. Omit lastmod rather than stamp the build time.
  const homes = (['en', 'es'] as const).map((lang) =>
    sitemapEntry({
      lang,
      path: `/${lang}`,
      alternatePath: lang === 'en' ? '/es' : '/en',
      changeFrequency: 'monthly',
      priority: 1,
    })
  )

  const blogs = (['en', 'es'] as const).map((lang) =>
    sitemapEntry({
      lang,
      path: `/${lang}/blog`,
      alternatePath: lang === 'en' ? '/es/blog' : '/en/blog',
      lastModified: lang === 'en' ? enBlogUpdated : esBlogUpdated,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  )

  // Like home, these pages have no content date.
  const sections = ['projects', 'apps'].flatMap((section) =>
    (['en', 'es'] as const).map((lang) =>
      sitemapEntry({
        lang,
        path: `/${lang}/${section}`,
        alternatePath: `/${lang === 'en' ? 'es' : 'en'}/${section}`,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    )
  )

  const enBlogRoutes = enPosts.map((post) =>
    sitemapEntry({
      lang: 'en',
      path: `/en/blog/${post.url}`,
      alternatePath: pairedBlogPath('en', post.url, esSlugs),
      lastModified: contentLastModified(post.updatedDate || post.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  )

  const esBlogRoutes = esPosts.map((post) =>
    sitemapEntry({
      lang: 'es',
      path: `/es/blog/${post.url}`,
      alternatePath: pairedBlogPath('es', post.url, enSlugs),
      lastModified: contentLastModified(post.updatedDate || post.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  )

  return [...homes, ...sections, ...blogs, ...enBlogRoutes, ...esBlogRoutes]
}
