import { getDictionary } from '@/app/[lang]/dictionaries'

import { BlogCard } from '@/components/cards/blog-card'
import { SectionHeading } from '@/components/section-heading'
import { Link } from '@/components/ui/link'

import { getAllPosts } from '@/lib/blog'

/** The two newest posts, for the home page. */
export async function LatestPosts({ lang }: { lang: 'en' | 'es' }) {
  const [posts, dictionary] = await Promise.all([
    getAllPosts(lang),
    getDictionary(lang),
  ])

  return (
    <section className="flex flex-col gap-8">
      <SectionHeading>{dictionary['blog']}</SectionHeading>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {posts.slice(0, 2).map((post) => (
          <BlogCard key={post.url} post={post} />
        ))}
      </div>
      <div className="text-ink-dim self-start text-sm">
        <Link href={`/${lang}/blog`} target="_self">
          {dictionary['all-posts']}
        </Link>
      </div>
    </section>
  )
}
