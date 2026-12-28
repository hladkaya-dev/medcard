// Русский словарь задаёт набор ключей: если в pl.ts или en.ts чего-то не хватает,
// проверка типов не пройдёт.
export const ru = {
  'nav.label': 'Разделы',
  'schedule.title': 'График',
  'schedule.empty': 'Здесь появятся визиты по годам',
  'doctors.title': 'Врачи',
  'doctors.empty': 'Здесь появится список врачей',
  'documents.title': 'Документы',
  'documents.empty': 'Здесь появятся анализы, УЗИ и выписки',
  'settings.title': 'Настройки',
  'settings.back': 'Назад',
  'settings.language': 'Язык приложения',
  'settings.sameAsPhone': 'Как в телефоне',
}

export type Messages = Record<keyof typeof ru, string>
