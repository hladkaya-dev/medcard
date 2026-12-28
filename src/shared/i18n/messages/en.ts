export const languageName = 'English'

// The English messages define the set of keys: a key missing from pl.ts or ru.ts
// fails the type check.
export const en = {
  'nav.label': 'Sections',
  'schedule.title': 'Plan',
  'schedule.empty': 'Your visits will appear here by year',
  'doctors.title': 'Doctors',
  'doctors.empty': 'Your doctors will appear here',
  'documents.title': 'Documents',
  'documents.empty': 'Your tests, ultrasounds and summaries will appear here',
  'settings.title': 'Settings',
  'settings.back': 'Back',
  'settings.language': 'App language',
  'settings.sameAsPhone': 'Same as phone',
}

export type Messages = Record<keyof typeof en, string>
