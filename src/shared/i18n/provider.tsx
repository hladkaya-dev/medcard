import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext } from './context'
import { readChoice, resolveLanguage, saveChoice } from './language'
import { MESSAGES } from './messages'
import type { I18n } from './types'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState(readChoice)
  const [phoneLanguages, setPhoneLanguages] = useState(navigator.languages)
  const language = resolveLanguage(choice, phoneLanguages)

  useEffect(() => {
    const update = () => setPhoneLanguages(navigator.languages)
    window.addEventListener('languagechange', update)
    return () => window.removeEventListener('languagechange', update)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = useMemo<I18n>(
    () => ({
      language,
      choice,
      setChoice: (next) => {
        saveChoice(next)
        setChoice(next)
      },
      t: (key) => MESSAGES[language][key],
    }),
    [language, choice],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
