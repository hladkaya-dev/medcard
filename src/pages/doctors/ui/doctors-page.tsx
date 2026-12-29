import { Plus } from 'lucide-react'
import { getOneOffDoctors, getRegularDoctors, useDoctors } from '@/entities/doctor'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/button'
import { SectionHeader } from '@/shared/ui/section-header'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { DoctorsList } from './doctors-list'
import { LoadingMessage } from './loading-message'

export function DoctorsPage() {
  const { t } = useI18n()
  const { data: doctors, isError, isFetching, refetch } = useDoctors()

  return (
    <>
      <SectionHeader
        title={t('doctors.title')}
        action={
          // Does nothing until the new doctor form exists.
          <Button
            type="button"
            variant="plain"
            size="icon"
            className="size-14"
            aria-label={t('doctors.add')}
          >
            <Plus aria-hidden className="size-6" strokeWidth={1.8} />
          </Button>
        }
      />
      {doctors ? (
        <Tabs defaultValue="regular" className="flex flex-1 flex-col gap-5 py-5">
          <TabsList aria-label={t('doctors.title')}>
            <TabsTrigger value="regular">{t('doctors.regular')}</TabsTrigger>
            <TabsTrigger value="one-off">{t('doctors.oneOff')}</TabsTrigger>
          </TabsList>
          <DoctorsList
            tab="regular"
            doctors={getRegularDoctors(doctors)}
            emptyText={t('doctors.emptyRegular')}
          />
          <DoctorsList
            tab="one-off"
            doctors={getOneOffDoctors(doctors)}
            emptyText={t('doctors.emptyOneOff')}
          />
        </Tabs>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-lg text-muted-foreground">
          {isError ? (
            <>
              <p role="alert">{t('doctors.error')}</p>
              <Button type="button" disabled={isFetching} onClick={() => void refetch()}>
                {t('doctors.retry')}
              </Button>
            </>
          ) : (
            <LoadingMessage />
          )}
        </div>
      )}
    </>
  )
}
