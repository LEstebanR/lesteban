'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useLang } from '@/hooks/use-lang'

import Image from 'next/image'

import { ScrambleText } from '@/components/scramble-text'
import { Icon } from '@/components/ui/icon'
import { Link } from '@/components/ui/link'

import type { App } from '@/lib/data'

/** `preview` adds the screenshot and is used on /apps, right under the h1. */
export function AppCard({
  app,
  preview = false,
}: {
  app: App
  preview?: boolean
}) {
  const lang = useLang()
  const dictionary = getClientDictionary(lang)
  const Heading = preview ? 'h2' : 'h3'

  return (
    <article
      data-scramble-host
      className="group hud-frame border-rule bg-panel/80 hover:bg-panel flex flex-col border transition-colors"
    >
      <span aria-hidden="true" className="sweep-line z-10" />
      {preview && (
        <div className="border-rule relative aspect-[4/3] w-full overflow-hidden border-b sm:aspect-[1264/410]">
          {/* Only the visible one loads: next/image is lazy and the other is display: none */}
          <Image
            src={`${app.image}-${lang}-light.webp`}
            alt=""
            fill
            className="object-cover object-left dark:hidden"
            sizes="(max-width: 640px) 250vw, 1088px"
          />
          <Image
            src={`${app.image}-${lang}-dark.webp`}
            alt=""
            fill
            className="hidden object-cover object-left dark:block"
            sizes="(max-width: 640px) 250vw, 1088px"
          />
        </div>
      )}
      <div className="flex flex-col gap-5 p-6 md:flex-row md:items-end md:justify-between md:gap-16">
        <div className="flex flex-col gap-3">
          <Heading className="font-heading text-2xl font-semibold tracking-tight">
            <ScrambleText text={app.name[lang]} duration={500} />
          </Heading>
          <p className="text-ink/75 max-w-xl leading-relaxed text-pretty">
            {dictionary[app.description]}
          </p>
        </div>
        <div className="shrink-0 text-sm">
          <Link
            href={`${app.url}/${lang}`}
            className="text-signal"
            withIcon={true}
            icon={<Icon name="arrow-up-right" />}
          >
            {`${dictionary['open-app']} ${app.name[lang]}`}
          </Link>
        </div>
      </div>
    </article>
  )
}
