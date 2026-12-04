import { getCanonicalUrl, getLanguageAlternates } from '@/lib/utils'

const HOME = {
  en: {
    title: 'Luis Esteban Ramirez | Software Developer',
    description:
      'Personal portfolio of Luis Esteban Ramirez, software developer specialized in web development and applications. Experience in React, TypeScript, and full-stack development.',
    keywords: [
      'Luis Esteban',
      'Software Developer',
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Colombia',
      'Portfolio',
    ],
    jobTitle: 'Software Developer',
    authorName: 'Luis Esteban Ramirez',
  },
  es: {
    title: 'Luis Esteban Ramírez | Desarrollador de Software',
    description:
      'Portafolio personal de Luis Esteban Ramírez, desarrollador de software en Colombia. Experiencia en React, TypeScript y desarrollo de aplicaciones web.',
    keywords: [
      'Luis Esteban',
      'Desarrollador de Software',
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Colombia',
      'Portafolio',
    ],
    jobTitle: 'Desarrollador de software',
    authorName: 'Luis Esteban Ramírez',
  },
} as const

const SAME_AS = [
  'https://github.com/LEstebanR',
  'https://www.linkedin.com/in/lestebanr/',
]

/**
 * Home title, description, self-canonical, reciprocal hreflang, and JSON-LD.
 * Each locale points at its own URL so /es is not the same entity as /en.
 */
export function homeSeo(lang: 'en' | 'es') {
  const copy = HOME[lang]
  const canonicalUrl = getCanonicalUrl(`/${lang}`)
  const alternateUrl = getCanonicalUrl(lang === 'en' ? '/es' : '/en')
  return {
    title: copy.title,
    description: copy.description,
    keywords: [...copy.keywords],
    authorName: copy.authorName,
    canonicalUrl,
    languages: getLanguageAlternates(lang, canonicalUrl, alternateUrl),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonicalUrl,
      name: copy.title,
      description: copy.description,
      inLanguage: lang,
      translationOfWork:
        lang === 'es'
          ? {
              '@type': 'ProfilePage' as const,
              url: alternateUrl,
              inLanguage: 'en' as const,
            }
          : undefined,
      workTranslation:
        lang === 'en'
          ? {
              '@type': 'ProfilePage' as const,
              url: alternateUrl,
              inLanguage: 'es' as const,
            }
          : undefined,
      mainEntity: {
        '@type': 'Person',
        name: 'Luis Esteban Ramírez',
        url: canonicalUrl,
        jobTitle: copy.jobTitle,
        sameAs: SAME_AS,
        knowsAbout: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      },
    },
  }
}
