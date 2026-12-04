import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test } from 'bun:test'

import React from 'react'

const { ScrambleText } = await import('@/components/scramble-text')

const realMatchMedia = window.matchMedia

afterEach(() => {
  cleanup()
  window.matchMedia = realMatchMedia
})

const settle = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** The animated copy (hidden from assistive tech). */
const glyphs = (root: HTMLElement) =>
  root.querySelector('[aria-hidden="true"]') as HTMLElement

describe('ScrambleText', () => {
  test('emits the text once in the initial markup', () => {
    const { container } = render(<ScrambleText text="Luis Esteban" />)
    expect(container.textContent).toBe('Luis Esteban')
    expect(glyphs(container).textContent).toBe('')
    expect(container.querySelector('.sr-only')).toBeNull()
    expect(screen.getByText('Luis Esteban')).toBeDefined()
  })

  test('keeps one stable copy while glyphs animate, then settles once', async () => {
    const { container } = render(
      <ScrambleText text="Host text" duration={200} />
    )
    await settle(40)
    expect(container.querySelector('.sr-only')?.textContent).toBe('Host text')
    const animated = glyphs(container).textContent ?? ''
    expect(animated.length).toBe('Host text'.length)
    expect(animated).not.toBe('Host text')
    await settle(250)
    expect(container.textContent).toBe('Host text')
    expect(glyphs(container).textContent).toBe('')
    expect(container.querySelector('.sr-only')).toBeNull()
  })

  test('re-runs when the pointer enters its host and settles once', async () => {
    const { container } = render(
      <div data-scramble-host data-testid="host">
        <ScrambleText text="Signal" duration={40} />
      </div>
    )
    await settle(120)
    fireEvent.pointerEnter(screen.getByTestId('host'))
    await settle(120)
    expect(container.textContent).toBe('Signal')
    expect(glyphs(container).textContent).toBe('')
  })

  test('stays still under reduced motion', async () => {
    window.matchMedia = ((query: string) => ({
      matches: true,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    })) as unknown as typeof window.matchMedia
    const { container } = render(<ScrambleText text="Calm" duration={40} />)
    await settle(60)
    expect(container.textContent).toBe('Calm')
    expect(glyphs(container).textContent).toBe('')
    expect(container.querySelector('.sr-only')).toBeNull()
  })
})
