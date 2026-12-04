'use client'

import { useHostDecode } from '@/hooks/use-host-decode'

import { useRef } from 'react'

export const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/[]{}=+*#%&'

export function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

interface ScrambleTextProps {
  text: string
  className?: string
  /** Duration of one decode pass in ms. */
  duration?: number
}

/**
 * Decodes `text` from random glyphs, once on mount and again whenever the
 * pointer enters the closest `[data-scramble-host]` (or itself).
 *
 * The settled markup contains `text` exactly once, so headings and link names
 * are not duplicated for crawlers. During a pass, assistive tech reads a
 * stable sr-only copy and the glyphs stay hidden from it.
 */
export function ScrambleText({
  text,
  className,
  duration = 700,
}: ScrambleTextProps) {
  const labelRef = useRef<HTMLSpanElement>(null)
  const ref = useRef<HTMLSpanElement>(null)

  useHostDecode(ref, {
    duration,
    onStart: () => {
      ;(labelRef.current as HTMLSpanElement).classList.add('sr-only')
    },
    onFrame: (progress) => {
      const glyphs = ref.current as HTMLSpanElement
      const label = labelRef.current as HTMLSpanElement
      if (progress >= 1) {
        glyphs.textContent = ''
        label.classList.remove('sr-only')
        return
      }
      const settled = Math.floor(progress * text.length)
      glyphs.textContent = Array.from(text, (char, i) =>
        i < settled || char === ' ' ? char : randomGlyph()
      ).join('')
    },
  })

  return (
    <span className={className}>
      <span ref={labelRef}>{text}</span>
      <span ref={ref} aria-hidden="true" />
    </span>
  )
}
