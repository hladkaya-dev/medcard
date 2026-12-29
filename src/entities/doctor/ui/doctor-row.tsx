import { Phone } from 'lucide-react'
import { formatDay, formatMonth, useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/button'
import { getNextVisit, isTimeToBook } from '../lib/visits'
import type { Doctor } from '../types'

export function DoctorRow({ doctor }: { doctor: Doctor }) {
  const { t } = useI18n()
  return (
    <li className="flex items-center gap-3">
      <div className="flex min-h-19 min-w-0 flex-1 flex-col justify-center leading-[1.35] wrap-anywhere">
        <span className="text-lg leading-[1.35]">{doctor.specialty}</span>
        <span className="text-muted-foreground">{doctor.name}</span>
        <DoctorVisit doctor={doctor} />
      </div>
      {doctor.phone && (
        <Button asChild variant="plain" size="icon" className="size-11">
          <a
            href={`tel:${doctor.phone.replace(/\s/g, '')}`}
            aria-label={`${t('doctors.call')} ${doctor.name}`}
          >
            <Phone aria-hidden className="size-5" strokeWidth={1.8} />
          </a>
        </Button>
      )}
    </li>
  )
}

/** The next visit of a regular doctor or the last visit of a one-off one. */
function DoctorVisit({ doctor }: { doctor: Doctor }) {
  const { t, language } = useI18n()
  const { bookedVisit, lastVisit, visitEveryMonths } = doctor

  if (isTimeToBook(doctor)) return <span className="text-warning">{t('doctors.timeToBook')}</span>

  const nextVisit = getNextVisit(doctor)
  if (nextVisit) {
    const text = bookedVisit ? formatDay(nextVisit, language) : formatMonth(nextVisit, language)
    return <span className="text-secondary-foreground">{text}</span>
  }

  if (visitEveryMonths !== null || !lastVisit) return null
  return (
    <span className="text-muted-foreground">
      {t('doctors.visited')} {formatDay(lastVisit, language)}
    </span>
  )
}
