import { Calendar, FileText, User } from 'lucide-react'

/** The sections of the bottom navigation, in display order. */
export const NAV_SECTIONS = [
  { to: '/', title: 'schedule.title', icon: Calendar },
  { to: '/doctors', title: 'doctors.title', icon: User },
  { to: '/documents', title: 'documents.title', icon: FileText },
] as const
