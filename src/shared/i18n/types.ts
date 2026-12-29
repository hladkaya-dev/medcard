import type { LANGUAGES } from '@/shared/config/languages'
import type { en } from './messages/en'

/** The texts of one language. The keys come from the English messages. */
export type Messages = Record<keyof typeof en, string>

export type Language = (typeof LANGUAGES)[number]

/** The choice in settings: a specific language, or "auto" to follow the phone. */
export type LanguageChoice = Language | 'auto'

export type I18n = {
  language: Language
  choice: LanguageChoice
  setChoice: (choice: LanguageChoice) => void
  t: (key: keyof Messages) => string
}
