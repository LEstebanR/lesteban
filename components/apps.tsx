'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useLang } from '@/hooks/use-lang'

import { AppCard } from '@/components/cards/app-card'
import { SectionHeading } from '@/components/section-heading'
import { Link } from '@/components/ui/link'

import { APPS } from '@/lib/data'

export function Apps() {
  const lang = useLang()
  const dictionary = getClientDictionary(lang)
  return (
    <section className="flex flex-col gap-8">
      <SectionHeading>{dictionary['apps']}</SectionHeading>
      <div className="flex flex-col gap-6">
        {APPS.map((app) => (
          <AppCard key={app.name} app={app} />
        ))}
      </div>
      <div className="text-ink-dim self-start text-sm">
        <Link href={`/${lang}/apps`} target="_self">
          {dictionary['all-apps']}
        </Link>
      </div>
    </section>
  )
}
