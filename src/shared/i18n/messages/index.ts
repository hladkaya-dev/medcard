import type { Language, Messages } from '../types'
import { en } from './en'
import { pl } from './pl'
import { ru } from './ru'

export const MESSAGES: Record<Language, Messages> = { ru, pl, en }
