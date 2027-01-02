'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useLang } from '@/hooks/use-lang'

import Image from 'next/image'
import NextLink from 'next/link'

import { ScrambleText } from '@/components/scramble-text'
import { Icon } from '@/components/ui/icon'

type BlogPost = {
  url: string
  title: string
  short_title: string
  date: string
  description: string
  image: string
  imagePosition?: string
  tags?: string[]
}

/** Same frame as the project and app cards. Use `h2` right under a page's h1. */
export function BlogCard({
  post,
  heading: Heading = 'h3',
}: {
  post: BlogPost
  heading?: 'h2' | 'h3'
}) {
  const lang = useLang()
  const dictionary = getClientDictionary(lang)

  return (
    <NextLink
      href={`/${lang}/blog/${post.url}`}
      data-scramble-host
      className="group hud-frame border-rule bg-panel/80 hover:bg-panel focus-visible:ring-halo focus-visible:ring-offset-canvas flex h-full flex-col border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <span aria-hidden="true" className="sweep-line z-10" />
      <div className="border-rule relative aspect-[16/10] w-full overflow-hidden border-b">
        <Image
          src={post.image}
          alt=""
          fill
          className="object-cover"
          style={{ objectPosition: post.imagePosition }}
          sizes="(max-width: 768px) 100vw, 532px"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <Heading className="font-heading text-2xl font-semibold tracking-tight">
          <ScrambleText text={post.title} duration={500} />
        </Heading>
        <p className="text-ink/75 flex-1 leading-relaxed">{post.description}</p>
        {post.tags && post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {post.tags.slice(0, 3).map((tag) => (
              <li key={tag} className="text-ink-dim font-mono text-xs">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="border-rule flex items-center justify-between border-t pt-4 text-sm">
          <time dateTime={post.date} className="text-ink-dim font-mono text-xs">
            {post.date}
          </time>
          <span
            aria-hidden="true"
            className="text-signal flex items-center gap-1"
          >
            <Icon name="arrow-up-right" />
            {dictionary['read-post']}
          </span>
        </div>
      </div>
    </NextLink>
  )
}
