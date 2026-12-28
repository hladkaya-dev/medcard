export const languages = ['ru', 'pl', 'en'] as const
export type Language = (typeof languages)[number]

/** The choice in settings: a specific language, or "auto" to follow the phone. */
export type LanguageChoice = Language | 'auto'

const STORAGE_KEY = 'medcard.language'

function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language === value)
}

export function readChoice(): LanguageChoice {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isLanguage(saved) ? saved : 'auto'
  } catch {
    // The browser may block storage. The choice then lasts until the tab is closed.
    return 'auto'
  }
}

export function saveChoice(choice: LanguageChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // See readChoice.
  }
}

/** The first phone language the app supports, or English if there is none. */
export function resolveLanguage(
  choice: LanguageChoice,
  phoneLanguages: readonly string[],
): Language {
  if (choice !== 'auto') return choice
  return phoneLanguages.map((tag) => tag.toLowerCase().split('-')[0]).find(isLanguage) ?? 'en'
}
