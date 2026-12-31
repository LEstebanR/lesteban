import { getDictionary } from '@/app/[lang]/dictionaries'

import type { Metadata } from 'next'

import { AppCard } from '@/components/cards/app-card'

import { TWITTER_HANDLE } from '@/lib/constants'
import { APPS } from '@/lib/data'
import { getCanonicalUrl, getLanguageAlternates } from '@/lib/utils'

type PageParams = {
  params: Promise<{
    lang: 'en' | 'es'
  }>
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params
  const dictionary = await getDictionary(lang)
  const canonicalPath = `/${lang}/apps`
  const canonicalUrl = getCanonicalUrl(canonicalPath)
  const alternateLang = lang === 'en' ? 'es' : 'en'
  const alternateUrl = getCanonicalUrl(`/${alternateLang}/apps`)

  const title = `${dictionary['apps']} | Luis Esteban`
  const description = dictionary['apps-description']

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(lang, canonicalUrl, alternateUrl),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      locale: lang === 'en' ? 'en_US' : 'es_ES',
      alternateLocale: lang === 'en' ? 'es_ES' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: TWITTER_HANDLE,
    },
  }
}

export default async function AppsPage({ params }: PageParams) {
  const { lang } = await params
  const dictionary = await getDictionary(lang)

  return (
    <div className="flex min-h-[calc(100vh-8rem)] w-full flex-col gap-12 py-16">
      <header className="flex flex-col gap-4">
        <h1 className="font-heading text-[clamp(2.75rem,8vw,6rem)] leading-[0.9] font-semibold tracking-tight uppercase">
          {dictionary['apps']}
        </h1>
        <p className="text-ink-dim max-w-xl text-lg">
          {dictionary['apps-description']}
        </p>
      </header>

      <div className="flex flex-col gap-6">
        {APPS.map((app) => (
          <AppCard key={app.name} app={app} preview />
        ))}
      </div>
    </div>
  )
}
