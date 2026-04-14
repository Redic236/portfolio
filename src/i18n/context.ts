import { createContext } from 'react'
import { messages } from './messages'
import type { Language, Messages } from './messages'

export interface I18nContextValue {
  lang: Language
  setLang: (l: Language) => void
  toggle: () => void
  t: Messages
  format: (template: string, values: Record<string, string>) => string
}

const defaultFormat = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? `{${key}}`)

export const defaultContext: I18nContextValue = {
  lang: 'zh',
  setLang: () => {},
  toggle: () => {},
  t: messages.zh,
  format: defaultFormat,
}

export const I18nContext = createContext<I18nContextValue>(defaultContext)
