import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { EmptyMessage } from './empty-message'
import { SectionHeader } from './section-header'

type EmptySectionProps = {
  title: string
  text: string
  icon: LucideIcon
  /** Button to the right of the title. */
  action?: ReactNode
}

export function EmptySection({ title, text, icon, action }: EmptySectionProps) {
  return (
    <>
      <SectionHeader title={title} action={action} />
      <EmptyMessage text={text} icon={icon} />
    </>
  )
}
