import { BE_MONTHS } from './messages/be'
import type { Language } from './types'

const LOCALES = { pl: 'pl', en: 'en-GB' } satisfies Record<Exclude<Language, 'be'>, string>

/** Dates are 'YYYY-MM-DD' strings. UTC keeps the day the same in every time zone. */
function format(date: string, language: keyof typeof LOCALES, day?: 'numeric') {
  return new Intl.DateTimeFormat(LOCALES[language], {
    day,
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

function beMonth(date: string) {
  return BE_MONTHS[Number(date.slice(5, 7)) - 1]!
}

/** '2027-02-11' as "11 February 2027". */
export function formatDay(date: string, language: Language) {
  if (language !== 'be') return format(date, language, 'numeric')
  return `${Number(date.slice(8))} ${beMonth(date)[1]} ${date.slice(0, 4)}`
}

/** '2027-04-29' as "April 2027". */
export function formatMonth(date: string, language: Language) {
  const text =
    language === 'be' ? `${beMonth(date)[0]} ${date.slice(0, 4)}` : format(date, language)
  return text.charAt(0).toUpperCase() + text.slice(1)
}
