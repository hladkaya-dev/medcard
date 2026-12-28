import { Link } from '@tanstack/react-router'
import { Calendar, Settings2 } from 'lucide-react'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/button'
import { EmptySection } from '@/shared/ui/empty-section'

export function SchedulePage() {
  const { t } = useI18n()
  return (
    <EmptySection
      title={t('schedule.title')}
      text={t('schedule.empty')}
      icon={Calendar}
      action={
        <Button asChild variant="ghost" size="icon" className="-mr-2.5">
          <Link to="/settings" aria-label={t('settings.title')}>
            <Settings2 aria-hidden className="size-5.5" strokeWidth={1.8} />
          </Link>
        </Button>
      }
    />
  )
}
