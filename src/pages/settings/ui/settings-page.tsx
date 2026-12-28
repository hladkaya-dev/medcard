import { useRouter } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import { LanguageSwitch } from '@/features/switch-language'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/button'

export function SettingsPage() {
  const { t } = useI18n()
  const router = useRouter()

  // A link to "/" would add a history entry, and the browser's Back would reopen settings.
  function goBack() {
    if (router.history.canGoBack()) router.history.back()
    else void router.navigate({ to: '/', replace: true })
  }

  return (
    <main className="flex flex-col gap-6 pb-safe">
      <Button
        type="button"
        variant="plain"
        size="icon"
        className="-ml-1.5"
        aria-label={t('settings.back')}
        onClick={goBack}
      >
        <ChevronLeft aria-hidden className="size-5" />
      </Button>
      <h1 className="text-3xl font-medium">{t('settings.title')}</h1>
      <LanguageSwitch />
    </main>
  )
}
