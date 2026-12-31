import {
  THEME_INIT_SCRIPT,
  readThemeCookie,
  saveLang,
  saveTheme,
  serializePreference,
} from './preferences'
import { afterEach, describe, expect, test } from 'bun:test'

afterEach(() => {
  document.cookie = 'le_theme=; Path=/; Max-Age=0'
  document.cookie = 'le_lang=; Path=/; Max-Age=0'
  localStorage.clear()
})

describe('serializePreference', () => {
  const base = 'le_theme=dark; Path=/; Max-Age=31536000; SameSite=Lax'

  test('shares the cookie across lesteban.dev and its subdomains', () => {
    for (const hostname of ['lesteban.dev', 'www.lesteban.dev']) {
      expect(
        serializePreference('le_theme', 'dark', {
          hostname,
          protocol: 'https:',
        })
      ).toBe(
        'le_theme=dark; Domain=.lesteban.dev; Path=/; Max-Age=31536000; SameSite=Lax; Secure'
      )
    }
  })

  test('is host-only on previews and lookalike domains', () => {
    for (const hostname of ['lesteban.vercel.app', 'notlesteban.dev']) {
      expect(
        serializePreference('le_theme', 'dark', {
          hostname,
          protocol: 'https:',
        })
      ).toBe(`${base}; Secure`)
    }
  })

  test('drops Secure on http', () => {
    expect(
      serializePreference('le_theme', 'dark', {
        hostname: 'localhost',
        protocol: 'http:',
      })
    ).toBe(base)
  })
})

describe('readThemeCookie', () => {
  test('finds the theme among other cookies', () => {
    expect(readThemeCookie('a=1; le_theme=system; b=2')).toBe('system')
    expect(readThemeCookie('le_theme=light')).toBe('light')
  })

  test('ignores missing, unknown and similarly named cookies', () => {
    expect(readThemeCookie('')).toBeUndefined()
    expect(readThemeCookie('le_theme=darkish')).toBeUndefined()
    expect(readThemeCookie('x_le_theme=dark')).toBeUndefined()
  })
})

describe('saving', () => {
  test('writes both cookies', () => {
    saveTheme('light')
    saveLang('es')
    expect(readThemeCookie(document.cookie)).toBe('light')
    expect(document.cookie).toContain('le_lang=es')
  })
})

describe('THEME_INIT_SCRIPT', () => {
  const run = () => new Function(THEME_INIT_SCRIPT)()

  test('the cookie replaces the theme next-themes had stored', () => {
    localStorage.setItem('theme', 'dark')
    saveTheme('light')
    run()
    expect(localStorage.getItem('theme')).toBe('light')
  })

  test('keeps the stored theme when there is no valid cookie', () => {
    localStorage.setItem('theme', 'light')
    document.cookie = 'le_theme=blue; Path=/'
    run()
    expect(localStorage.getItem('theme')).toBe('light')
  })
})
