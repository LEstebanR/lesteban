import { homeSeo } from './seo'
import { describe, expect, test } from 'bun:test'

const EN = 'https://www.lesteban.dev/en'
const ES = 'https://www.lesteban.dev/es'

describe('homeSeo', () => {
  test('english home is self-canonical and describes a software developer', () => {
    const seo = homeSeo('en')
    expect(seo.title).toBe('Luis Esteban Ramirez | Software Developer')
    expect(seo.title.toLowerCase()).not.toContain('frontend')
    expect(seo.description.toLowerCase()).not.toContain('frontend')
    expect(seo.canonicalUrl).toBe(EN)
    expect(seo.languages).toEqual({
      en: EN,
      es: ES,
      'x-default': EN,
    })
    expect(seo.jsonLd.url).toBe(EN)
    expect(seo.jsonLd.inLanguage).toBe('en')
    expect(seo.jsonLd.mainEntity.url).toBe(EN)
    expect(seo.jsonLd.mainEntity.jobTitle).toBe('Software Developer')
    expect(seo.jsonLd.workTranslation).toEqual({
      '@type': 'ProfilePage',
      url: ES,
      inLanguage: 'es',
    })
    expect(seo.jsonLd.translationOfWork).toBeUndefined()
    expect(JSON.stringify(seo.jsonLd)).not.toContain('translationOfWork')
  })

  test('spanish home is self-canonical, reciprocal, and written in spanish', () => {
    const seo = homeSeo('es')
    expect(seo.title).toBe('Luis Esteban Ramírez | Desarrollador de Software')
    expect(seo.description).toContain('desarrollador de software')
    expect(seo.description.toLowerCase()).not.toContain('frontend')
    expect(seo.description.toLowerCase()).not.toContain('full-stack')
    expect(seo.description).not.toBe(homeSeo('en').description)
    expect(seo.authorName).toBe('Luis Esteban Ramírez')
    expect(seo.canonicalUrl).toBe(ES)
    expect(seo.languages).toEqual({
      es: ES,
      en: EN,
      'x-default': EN,
    })
    expect(seo.languages.en).toBe(homeSeo('en').languages.en)
    expect(seo.languages.es).toBe(homeSeo('en').languages.es)
    expect(seo.jsonLd.url).toBe(ES)
    expect(seo.jsonLd.inLanguage).toBe('es')
    expect(seo.jsonLd.mainEntity.url).toBe(ES)
    expect(seo.jsonLd.mainEntity.jobTitle).toBe('Desarrollador de software')
    expect(seo.jsonLd.translationOfWork).toEqual({
      '@type': 'ProfilePage',
      url: EN,
      inLanguage: 'en',
    })
    expect(seo.jsonLd.workTranslation).toBeUndefined()
    expect(JSON.stringify(seo.jsonLd)).not.toContain('workTranslation')
  })
})
