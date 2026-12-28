import { en, languageName as enName } from './en'
import { languageName as plName, pl } from './pl'
import { languageName as ruName, ru } from './ru'

export const MESSAGES = { ru, pl, en }

/** Each language is shown under its own name, whatever the app language is. */
export const LANGUAGE_NAMES = { ru: ruName, pl: plName, en: enName }
