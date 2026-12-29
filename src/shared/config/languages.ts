/** The app languages, in the order shown in settings. */
export const LANGUAGES = ['be', 'pl', 'en'] as const

/** Each language is shown under its own name, whatever the app language is. */
export const LANGUAGE_NAMES = {
  be: 'Беларуская',
  pl: 'Polski',
  en: 'English',
} satisfies Record<(typeof LANGUAGES)[number], string>
