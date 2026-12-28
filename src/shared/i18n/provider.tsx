import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type I18n } from './context'
import { readChoice, resolveLanguage, saveChoice } from './language'
import { en } from './messages/en'
import { pl } from './messages/pl'
import { ru } from './messages/ru'

const messages = { ru, pl, en }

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
      t: (key) => messages[language][key],
    }),
    [language, choice],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
