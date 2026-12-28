import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { LanguageSwitch } from '@/features/switch-language'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/button'

export function SettingsPage() {
  const { t } = useI18n()
  return (
    <div className="flex flex-col gap-6">
      <Button asChild variant="plain" size="icon" className="-ml-1.5">
        <Link to="/" aria-label={t('settings.back')}>
          <ChevronLeft aria-hidden className="size-5" />
        </Link>
      </Button>
      <h1 className="text-3xl font-medium">{t('settings.title')}</h1>
      <LanguageSwitch />
    </div>
  )
}
