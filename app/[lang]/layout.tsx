import { getDictionary } from '@/app/[lang]/dictionaries'
import '@/app/globals.css'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import type { Metadata } from 'next'

import { IBM_Plex_Mono, IBM_Plex_Sans, Tektur } from 'next/font/google'

import { BreadcrumbProvider } from '@/components/breadcrumb-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeSync } from '@/components/theme-sync'
import { Footer } from '@/components/ui/footer'
import { Header } from '@/components/ui/header'
import { ScrollToTop } from '@/components/ui/scroll-to-top'

import { BASE_URL, SITE_NAME, TWITTER_HANDLE } from '@/lib/constants'
import { THEME_INIT_SCRIPT } from '@/lib/preferences'
import { homeSeo } from '@/lib/seo'

const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const tektur = Tektur({
  variable: '--font-tektur',
  subsets: ['latin'],
  display: 'swap',
  axes: ['wdth'],
})

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
})

const locales = ['en', 'es'] as const

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

// Unknown segments such as /fr, /random-thing, and /manifest.webmanifest must
// not render the English homepage.
export const dynamicParams = false

type LayoutParams = {
  params: Promise<{
    lang: string
  }>
}

export async function generateMetadata({
  params,
}: LayoutParams): Promise<Metadata> {
  const { lang } = await params
  const validLang = lang === 'es' ? 'es' : 'en'
  const seo = homeSeo(validLang)

  return {
    metadataBase: new URL(BASE_URL),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: seo.authorName }],
    creator: seo.authorName,
    publisher: seo.authorName,
    alternates: {
      canonical: seo.canonicalUrl,
      languages: seo.languages,
    },
    openGraph: {
      type: 'website',
      locale: validLang === 'en' ? 'en_US' : 'es_ES',
      alternateLocale: validLang === 'en' ? 'es_ES' : 'en_US',
      url: seo.canonicalUrl,
      title: seo.title,
      description: seo.description,
      siteName: `${SITE_NAME} Portfolio`,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      creator: TWITTER_HANDLE,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'gv-xgsjg4sm7rtc4i.dv.googlehosted.com',
    },
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const validLang = lang === 'es' ? 'es' : 'en'
  const dictionary = await getDictionary(validLang)
  return (
    <html lang={validLang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Luis Esteban: Blog"
          href="/feed.xml"
        />
      </head>
      <body
        className={`${plexSans.variable} ${tektur.variable} ${plexMono.variable} flex min-h-screen flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <ThemeSync />
          <BreadcrumbProvider>
            <a
              href="#main-content"
              className="focus:bg-canvas focus:text-ink focus:ring-halo focus:border-halo sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:border focus:px-4 focus:py-2 focus:ring-2"
            >
              {dictionary['skip-to-content']}
            </a>
            <div className="flex w-full flex-1 flex-col items-center justify-center">
              <Header />
              <main
                id="main-content"
                className="mt-16 flex w-full max-w-6xl flex-1 flex-col px-4 md:px-8"
              >
                {children}
                <Analytics />
              </main>
            </div>
            <Footer builtYear={new Date().getFullYear()} />
            <ScrollToTop />
          </BreadcrumbProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}
