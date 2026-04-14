import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LANGUAGES, messages } from './messages'
import type { Language } from './messages'
import { I18nContext } from './context'
import type { I18nContextValue } from './context'

const STORAGE_KEY = 'portfolio-lang'

function detectInitial(): Language {
  if (typeof window === 'undefined') return 'zh'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'zh' || stored === 'en') return stored
  const browser = navigator.language?.toLowerCase() ?? ''
  return browser.startsWith('zh') ? 'zh' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => detectInitial())

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const setLang = useCallback((l: Language) => {
    if (LANGUAGES.includes(l)) setLangState(l)
  }, [])

  const toggle = useCallback(() => {
    setLangState((prev) => (prev === 'zh' ? 'en' : 'zh'))
  }, [])

  const format = useCallback(
    (template: string, values: Record<string, string>) =>
      template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? `{${key}}`),
    [],
  )

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, toggle, t: messages[lang], format }),
    [lang, setLang, toggle, format],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
