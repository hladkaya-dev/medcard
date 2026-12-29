import type { Messages } from '../types'

export const be: Messages = {
  'nav.label': 'Раздзелы',
  'schedule.title': 'Графік',
  'schedule.empty': 'Тут з’явяцца візіты па гадах',
  'doctors.title': 'Урачы',
  'doctors.add': 'Дадаць урача',
  'doctors.regular': 'Рэгулярна',
  'doctors.oneOff': 'Аднаразова',
  'doctors.emptyRegular': 'Тут з’явяцца ўрачы для рэгулярных візітаў',
  'doctors.emptyOneOff': 'Тут з’явяцца ўрачы для аднаразовых візітаў',
  'doctors.loading': 'Загрузка…',
  'doctors.loadingSlow': 'Сервер прачынаецца. Гэта можа заняць хвіліну',
  'doctors.error': 'Не атрымалася загрузіць спіс урачоў',
  'doctors.retry': 'Паўтарыць',
  'doctors.timeToBook': 'Час запісацца',
  'doctors.visited': 'Візіт',
  'doctors.call': 'Патэлефанаваць:',
  'documents.title': 'Дакументы',
  'documents.empty': 'Тут з’явяцца аналізы, УЗД і выпіскі',
  'settings.title': 'Налады',
  'settings.back': 'Назад',
  'settings.language': 'Мова праграмы',
  'settings.sameAsPhone': 'Як у тэлефоне',
}

/** Chrome has no Belarusian dates in Intl. Each month: on its own, then after a day number. */
export const BE_MONTHS = [
  ['студзень', 'студзеня'],
  ['люты', 'лютага'],
  ['сакавік', 'сакавіка'],
  ['красавік', 'красавіка'],
  ['май', 'мая'],
  ['чэрвень', 'чэрвеня'],
  ['ліпень', 'ліпеня'],
  ['жнівень', 'жніўня'],
  ['верасень', 'верасня'],
  ['кастрычнік', 'кастрычніка'],
  ['лістапад', 'лістапада'],
  ['снежань', 'снежня'],
] as const
