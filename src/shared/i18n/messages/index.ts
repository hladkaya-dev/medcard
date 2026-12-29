import type { Language, Messages } from '../types'
import { be } from './be'
import { en } from './en'
import { pl } from './pl'

export const MESSAGES: Record<Language, Messages> = { be, pl, en }
