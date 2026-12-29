import type { LucideIcon } from 'lucide-react'

type EmptyMessageProps = {
  text: string
  icon: LucideIcon
}

export function EmptyMessage({ text, icon: Icon }: EmptyMessageProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-muted-foreground">
      <span className="flex size-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
        <Icon aria-hidden className="size-8" strokeWidth={1.8} />
      </span>
      <p className="max-w-60 text-lg text-balance">{text}</p>
    </div>
  )
}
