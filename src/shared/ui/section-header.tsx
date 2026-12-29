import type { ReactNode } from 'react'

type SectionHeaderProps = {
  title: string
  /** Button to the right of the title. */
  action?: ReactNode
}

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <header className="flex min-h-14 items-center justify-between">
      <h1 className="text-3xl font-medium">{title}</h1>
      {action}
    </header>
  )
}
