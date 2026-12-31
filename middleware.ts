import { NextRequest, NextResponse } from 'next/server'

import { LANG_COOKIE } from '@/lib/preferences'

const locales = ['en', 'es']

/** The language chosen in a selector wins over the browser's. */
export function getLocale(
  headers: {
    get: (key: string) => string | null
  },
  preferred?: string
): string {
  if (preferred && locales.includes(preferred)) return preferred
  const acceptLanguage = headers.get('accept-language')?.split(',')[0]
  const language = acceptLanguage?.split('-')[0]
  return locales.includes(language || '') ? (language as string) : 'en'
}

/**
 * Bare paths that have a real localized page. Everything else should fall
 * through to the app router and 404, including unsupported locales.
 */
export function isLocalizablePath(pathname: string): boolean {
  if (pathname === '/') return true
  // Static files under /blog (e.g. post cover images in public/blog/) are
  // served as-is; post slugs never contain a file extension.
  if (/\.[a-z0-9]+$/i.test(pathname)) return false
  const parts = pathname.split('/').filter(Boolean)
  if (parts[0] === 'apps' || parts[0] === 'projects') return parts.length === 1
  if (parts[0] !== 'blog') return false
  return parts.length === 1 || parts.length === 2
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return
  if (!isLocalizablePath(pathname)) return

  const locale = getLocale(
    request.headers,
    request.cookies.get(LANG_COOKIE)?.value
  )
  request.nextUrl.pathname =
    pathname === '/' ? `/${locale}` : `/${locale}${pathname}`
  // Temporary: browsers remember a 301 and would ignore a later language choice
  return NextResponse.redirect(request.nextUrl, { status: 307 })
}

export const config = {
  // Only known unprefixed routes. A catch-all matcher would send unknown
  // paths (and unsupported locales) to /en/..., which the [lang] page then
  // rendered as the homepage.
  matcher: ['/', '/projects', '/apps', '/blog', '/blog/:path*'],
}
