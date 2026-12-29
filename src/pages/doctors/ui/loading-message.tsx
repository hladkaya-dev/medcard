import { useEffect, useState } from 'react'
import { useI18n } from '@/shared/i18n'

const SLOW_AFTER_MS = 4_000

/** After a few seconds explains the wait, so that the screen does not look broken. */
export function LoadingMessage() {
  const { t } = useI18n()
  const [isSlow, setIsSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [])

  return <p role="status">{t(isSlow ? 'doctors.loadingSlow' : 'doctors.loading')}</p>
}
