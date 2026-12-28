/** The app languages, in the order shown in settings. */
export const LANGUAGES = ['ru', 'pl', 'en'] as const

/** Each language is shown under its own name, whatever the app language is. */
export const LANGUAGE_NAMES = {
  ru: 'Русский',
  pl: 'Polski',
  en: 'English',
} satisfies Record<(typeof LANGUAGES)[number], string>
