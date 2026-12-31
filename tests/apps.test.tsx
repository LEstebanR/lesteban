import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, mock, test } from 'bun:test'

import React from 'react'

const state = { pathname: '/en' }

mock.module('next/navigation', () => ({
  usePathname: () => state.pathname,
}))

mock.module('next/link', () => ({
  default: ({
    href,
    children,
    target,
  }: {
    href: string
    children: React.ReactNode
    target?: string
  }) => React.createElement('a', { href, target }, children),
}))

mock.module('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) =>
    React.createElement('img', { src, alt }),
}))

const MOCK_DICT: Record<string, string> = {
  apps: 'Apps',
  'hoy-tambien-description': 'A paper-style sheet',
  'open-app': 'Open',
  'all-apps': 'Go to the apps page',
}

mock.module('@/app/[lang]/dictionaries/client', () => ({
  getClientDictionary: () => MOCK_DICT,
}))

afterEach(() => {
  cleanup()
  state.pathname = '/en'
})

const { Apps } = await import('@/components/apps')
const { AppCard } = await import('@/components/cards/app-card')
const { APPS } = await import('@/lib/data')

describe('Apps', () => {
  test('lists the app and links to the apps page', () => {
    render(<Apps />)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Today too' })
    ).toBeDefined()
    expect(screen.getByText('A paper-style sheet')).toBeDefined()
    const all = screen.getByRole('link', { name: 'Go to the apps page' })
    expect(all.getAttribute('href')).toBe('/en/apps')
    expect(all.getAttribute('target')).toBe('_self')
  })
})

describe('AppCard', () => {
  test('names and opens the app in the language of the page', () => {
    for (const [lang, name] of [
      ['en', 'Today too'],
      ['es', 'Hoy también'],
    ]) {
      state.pathname = `/${lang}/apps`
      render(<AppCard app={APPS[0]} />)
      expect(
        screen.getByRole('link', { name: `Open ${name}` }).getAttribute('href')
      ).toBe(`https://habitos.lesteban.dev/${lang}`)
      cleanup()
    }
  })

  test('previews both themes, in the language of the page', () => {
    state.pathname = '/es/apps'
    const { container, rerender } = render(<AppCard app={APPS[0]} />)
    expect(container.querySelectorAll('img')).toHaveLength(0)
    rerender(<AppCard app={APPS[0]} preview />)
    expect(
      Array.from(container.querySelectorAll('img'), (img) =>
        img.getAttribute('src')
      )
    ).toEqual([
      '/apps/hoy-tambien-es-light.webp',
      '/apps/hoy-tambien-es-dark.webp',
    ])
    expect(screen.getByRole('heading', { level: 2 })).toBeDefined()
  })
})
