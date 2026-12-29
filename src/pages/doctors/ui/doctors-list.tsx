import { User } from 'lucide-react'
import { DoctorRow, type Doctor } from '@/entities/doctor'
import { EmptyMessage } from '@/shared/ui/empty-message'
import { TabsContent } from '@/shared/ui/tabs'

type DoctorsListProps = {
  tab: string
  doctors: Doctor[]
  emptyText: string
}

export function DoctorsList({ tab, doctors, emptyText }: DoctorsListProps) {
  return (
    <TabsContent
      value={tab}
      className="flex-1 data-[state=active]:flex data-[state=active]:flex-col"
    >
      {doctors.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {doctors.map((doctor) => (
            <DoctorRow key={doctor.id} doctor={doctor} />
          ))}
        </ul>
      ) : (
        <EmptyMessage text={emptyText} icon={User} />
      )}
    </TabsContent>
  )
}
