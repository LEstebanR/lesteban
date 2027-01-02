'use client'

import { getClientDictionary } from '@/app/[lang]/dictionaries/client'
import { useHasMounted } from '@/hooks/use-has-mounted'
import { useLang } from '@/hooks/use-lang'

import Link from 'next/link'

import { ScrambleText } from '@/components/scramble-text'
import { Icon } from '@/components/ui/icon'

/** `builtYear` is the year in the static HTML; the browser then shows its own. */
export function Footer({ builtYear }: { builtYear: number }) {
  const lang = useLang()
  const dictionary = getClientDictionary(lang)
  const year = useHasMounted() ? new Date().getFullYear() : builtYear

  return (
    <footer className="border-rule w-full border-t">
      <div className="text-ink-dim mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 font-mono text-xs md:px-8">
        <span>© {year} Luis Esteban Ramírez</span>
        <span className="flex items-center gap-1.5">
          {dictionary['made-with' as keyof typeof dictionary]}
          <Icon name="heart" className="text-flare size-3.5" />
          {dictionary['by' as keyof typeof dictionary]}
          <Link
            href={`/${lang}`}
            target="_self"
            data-scramble-host
            className="hover:text-signal text-ink transition-colors"
          >
            <ScrambleText text="LEstebanR" duration={450} />
          </Link>
        </span>
      </div>
    </footer>
  )
}
