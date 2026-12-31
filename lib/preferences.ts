/**
 * Theme and language shared with the apps on *.lesteban.dev through cookies.
 * The names, values and attributes are a contract with those repositories:
 * change them there too. Cookies are only written when the visitor uses a
 * selector; without one, each site applies its own default.
 */
export const THEME_COOKIE = 'le_theme'
export const LANG_COOKIE = 'le_lang'

export type ThemePreference = 'light' | 'dark' | 'system'
export type LangPreference = 'en' | 'es'

const ROOT_DOMAIN = 'lesteban.dev'
const ONE_YEAR = 31536000

/** Theme stored in a `document.cookie` string, ignoring unknown values. */
export function readThemeCookie(cookies: string): ThemePreference | undefined {
  const match = cookies.match(/(?:^|;\s*)le_theme=(light|dark|system)(?:;|$)/)
  return match?.[1] as ThemePreference | undefined
}

/**
 * Serialized cookie for the current location. Localhost and vercel.app
 * previews get a host-only cookie, since they can't set the shared domain.
 */
export function serializePreference(
  name: string,
  value: string,
  { hostname, protocol }: { hostname: string; protocol: string }
): string {
  const shared =
    hostname === ROOT_DOMAIN || hostname.endsWith(`.${ROOT_DOMAIN}`)
  return [
    `${name}=${value}`,
    ...(shared ? [`Domain=.${ROOT_DOMAIN}`] : []),
    'Path=/',
    `Max-Age=${ONE_YEAR}`,
    'SameSite=Lax',
    ...(protocol === 'https:' ? ['Secure'] : []),
  ].join('; ')
}

export function saveTheme(theme: ThemePreference) {
  document.cookie = serializePreference(THEME_COOKIE, theme, window.location)
}

export function saveLang(lang: LangPreference) {
  document.cookie = serializePreference(LANG_COOKIE, lang, window.location)
}

/**
 * Runs in <head>, before the next-themes script: copies the shared cookie into
 * the localStorage key next-themes reads, so the first paint is already right.
 */
export const THEME_INIT_SCRIPT = `try{var m=document.cookie.match(/(?:^|;\\s*)${THEME_COOKIE}=(light|dark|system)(?:;|$)/);if(m)localStorage.setItem('theme',m[1])}catch(e){}`
