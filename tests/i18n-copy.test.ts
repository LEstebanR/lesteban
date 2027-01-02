import en from '@/app/[lang]/dictionaries/en.json'
import es from '@/app/[lang]/dictionaries/es.json'
import { describe, expect, test } from 'bun:test'

/** Brands, product names, and the loanwords "apps" and "blog", which match in both locales. */
const SAME_IN_BOTH = new Set([
  'apps',
  'blog',
  'github',
  'linkedin',
  'usechangelog',
  'devpeoplz',
  'roadmapcol',
  'conexory',
  'lesfin',
])

describe('spanish copy', () => {
  test('prose keys are translated instead of copied from english', () => {
    const untranslated = (Object.keys(en) as (keyof typeof en)[]).filter(
      (key) => !SAME_IN_BOTH.has(key) && en[key] === es[key]
    )
    expect(untranslated).toEqual([])
  })

  test('describes him as a software developer, in spanish', () => {
    expect(es['hero-role'].toLowerCase()).toContain('desarrollador de software')
    expect(es['hero-role'].toLowerCase()).not.toContain('frontend')
    expect(es['hero-role'].toLowerCase()).not.toContain('indie')
    expect(es['product-engineer']).toBe('Ingeniero de producto')
    expect(es['frontend-developer']).toBe('Desarrollador frontend')
    expect(es['frontend-developer-freelance']).toBe(
      'Desarrollador frontend freelance'
    )
    expect(es['fullstack-developer']).toBe('Desarrollador fullstack')
    expect(es['frontend-development']).toBe('Desarrollo frontend')
    expect(es['backend-development']).toBe('Desarrollo backend')
    expect(es.email).toBe('Correo')
    expect(es.hello).toBe('Hola, soy')
    const prose = (Object.keys(es) as (keyof typeof es)[])
      .filter((key) => !SAME_IN_BOTH.has(key))
      .map((key) => es[key])
      .join('\n')
    expect(prose).not.toMatch(
      /Product Engineer|indie hacker|full-stack|Changelog|widget/i
    )
  })
})
