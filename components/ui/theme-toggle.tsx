'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useLang } from '@/hooks/use-lang'

import * as React from 'react'

import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'

import { saveTheme } from '@/lib/preferences'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const dictionary = getClientDictionary(useLang())
  const toggle = () => {
    // Resolved, so the first click also flips a 'system' preference
    const next = resolvedTheme === 'light' ? 'dark' : 'light'
    setTheme(next)
    saveTheme(next)
  }

  return (
    <Button variant="outline" size="icon" onClick={toggle} className="relative">
      <Icon
        name="moon"
        className="text-ink size-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
      />
      <Icon
        name="sun"
        className="text-ink absolute size-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
      />
      <span className="sr-only">{dictionary['toggle-theme']}</span>
    </Button>
  )
}
