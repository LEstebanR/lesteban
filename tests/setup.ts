import { GlobalRegistrator } from '@happy-dom/global-registrator'

// A real URL: cookies are not stored on about:blank
GlobalRegistrator.register({ url: 'http://localhost/' })

// Query what assistive tech perceives: text hidden with aria-hidden (e.g.
// ScrambleText's glyphs while a decode pass is running) is skipped
const { configure } = await import('@testing-library/react')
configure({ defaultIgnore: 'script, style, [aria-hidden="true"]' })
