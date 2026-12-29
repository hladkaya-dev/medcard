import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type EmptySectionProps = {
  title: string
  text: string
  icon: LucideIcon
  /** Button to the right of the title. */
  action?: ReactNode
}

export function EmptySection({ title, text, icon: Icon, action }: EmptySectionProps) {
  return (
    <>
      <header className="flex min-h-14 items-center justify-between">
        <h1 className="text-3xl font-medium">{title}</h1>
        {action}
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-muted-foreground">
        <span className="flex size-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Icon aria-hidden className="size-8" strokeWidth={1.8} />
        </span>
        <p className="max-w-60 text-lg text-balance">{text}</p>
      </div>
    </>
  )
}
