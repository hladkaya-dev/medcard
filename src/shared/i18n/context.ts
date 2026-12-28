import { createContext, useContext } from 'react'
import type { Language, LanguageChoice } from './language'
import type { Messages } from './messages/en'

export type I18n = {
  language: Language
  choice: LanguageChoice
  setChoice: (choice: LanguageChoice) => void
  t: (key: keyof Messages) => string
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used within I18nProvider')
  return value
}
