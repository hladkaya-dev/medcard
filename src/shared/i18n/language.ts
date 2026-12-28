export const languages = ['ru', 'pl', 'en'] as const
export type Language = (typeof languages)[number]

/** Выбор в настройках: конкретный язык или «как в телефоне». */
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
    // Браузер может запретить хранилище. Тогда выбор живёт до закрытия вкладки.
    return 'auto'
  }
}

export function saveChoice(choice: LanguageChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // См. readChoice.
  }
}

/** Первый из языков телефона, который знает приложение. Если такого нет, английский. */
export function resolveLanguage(
  choice: LanguageChoice,
  phoneLanguages: readonly string[],
): Language {
  if (choice !== 'auto') return choice
  return phoneLanguages.map((tag) => tag.toLowerCase().split('-')[0]).find(isLanguage) ?? 'en'
}
