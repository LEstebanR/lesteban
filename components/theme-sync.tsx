'use client'

import { useEffect } from 'react'

import { useTheme } from 'next-themes'

import { readThemeCookie } from '@/lib/preferences'

/**
 * Picks up a theme chosen on another lesteban.dev site while this tab was in
 * the background. `pageshow` covers pages restored from the back/forward cache.
 */
export function ThemeSync() {
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const sync = () => {
      if (document.visibilityState !== 'visible') return
      const shared = readThemeCookie(document.cookie)
      if (shared && shared !== theme) setTheme(shared)
    }
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [theme, setTheme])

  return null
}
