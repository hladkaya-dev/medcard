import { Link, Outlet } from '@tanstack/react-router'
import { NAV_SECTIONS } from '@/shared/config/navigation'
import { useI18n } from '@/shared/i18n'

/**
 * Shared screen frame: a phone-width column with an inset for the iPhone notch.
 * The bottom inset belongs to each screen: a sticky menu needs it inside, not around itself.
 */
export function Screen() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-7 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <Outlet />
    </div>
  )
}

/** The three sections with the bottom navigation. */
export function SectionsLayout() {
  const { t } = useI18n()
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <nav
        aria-label={t('nav.label')}
        className="sticky bottom-0 grid grid-cols-3 bg-background pt-2 pb-safe"
      >
        {NAV_SECTIONS.map(({ to, title, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: true }}
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-[13px] text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring aria-[current=page]:font-semibold aria-[current=page]:text-secondary-foreground"
          >
            <Icon aria-hidden className="size-5.5" strokeWidth={1.8} />
            {t(title)}
          </Link>
        ))}
      </nav>
    </>
  )
}
