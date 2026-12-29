import { User } from 'lucide-react'
import { useI18n } from '@/shared/i18n'
import { EmptySection } from '@/shared/ui/empty-section'

export function DoctorsPage() {
  const { t } = useI18n()
  return <EmptySection title={t('doctors.title')} text={t('doctors.empty')} icon={User} />
}
