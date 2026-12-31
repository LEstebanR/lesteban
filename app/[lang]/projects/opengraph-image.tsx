import { getDictionary } from '@/app/[lang]/dictionaries'

import { ImageResponse } from 'next/og'

import {
  BrandOgImage,
  ogImageContentType,
  ogImageOptions,
  ogImageSize,
} from '@/components/og/brand-og-image'

export const size = ogImageSize
export const contentType = ogImageContentType

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string }
}) {
  const { lang } = await params
  const validLang = lang === 'es' ? 'es' : 'en'
  const dictionary = await getDictionary(validLang)

  return [
    {
      id: validLang,
      alt:
        validLang === 'es'
          ? dictionary['projects-description']
          : 'Luis Esteban: Projects',
      size: ogImageSize,
      contentType: ogImageContentType,
    },
  ]
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: 'en' | 'es' }>
}) {
  const { lang } = await params
  const validLang = lang === 'es' ? 'es' : 'en'
  const dictionary = await getDictionary(validLang)

  return new ImageResponse(
    (
      <BrandOgImage
        eyebrow="lesteban.dev/projects"
        title={dictionary['projects']}
        subtitle={dictionary['projects-description']}
      />
    ),
    ogImageOptions()
  )
}
