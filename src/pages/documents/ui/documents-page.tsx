import { FileText } from 'lucide-react'
import { useI18n } from '@/shared/i18n'
import { EmptySection } from '@/shared/ui/empty-section'

export function DocumentsPage() {
  const { t } = useI18n()
  return <EmptySection title={t('documents.title')} text={t('documents.empty')} icon={FileText} />
}
