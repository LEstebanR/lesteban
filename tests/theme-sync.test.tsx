import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, mock, test } from 'bun:test'

const state = { theme: 'dark', visibility: 'visible' }
const setTheme = mock((_theme: string) => {})

mock.module('next-themes', () => ({
  useTheme: () => ({ theme: state.theme, resolvedTheme: 'dark', setTheme }),
}))

const { ThemeSync } = await import('@/components/theme-sync')

const becomeVisible = () =>
  document.dispatchEvent(new Event('visibilitychange'))

beforeEach(() => {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    get: () => state.visibility,
  })
})

afterEach(() => {
  cleanup()
  setTheme.mockClear()
  state.visibility = 'visible'
  Reflect.deleteProperty(document, 'visibilityState')
  document.cookie = 'le_theme=; Path=/; Max-Age=0'
})

describe('ThemeSync', () => {
  test('applies a theme chosen on another site when the tab returns', () => {
    render(<ThemeSync />)
    document.cookie = 'le_theme=light; Path=/'
    becomeVisible()
    expect(setTheme).toHaveBeenCalledWith('light')
  })

  test('also checks when restored from the back/forward cache', () => {
    render(<ThemeSync />)
    document.cookie = 'le_theme=system; Path=/'
    window.dispatchEvent(new Event('pageshow'))
    expect(setTheme).toHaveBeenCalledWith('system')
  })

  test('does nothing while hidden, without a cookie, or when unchanged', () => {
    render(<ThemeSync />)
    becomeVisible()
    document.cookie = 'le_theme=dark; Path=/'
    becomeVisible()
    document.cookie = 'le_theme=light; Path=/'
    state.visibility = 'hidden'
    becomeVisible()
    expect(setTheme).not.toHaveBeenCalled()
  })

  test('stops listening once unmounted', () => {
    render(<ThemeSync />).unmount()
    document.cookie = 'le_theme=light; Path=/'
    becomeVisible()
    expect(setTheme).not.toHaveBeenCalled()
  })
})
