import {
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
} from '@tanstack/react-router'
import { DoctorsPage } from '@/pages/doctors'
import { DocumentsPage } from '@/pages/documents'
import { SchedulePage } from '@/pages/schedule'
import { SettingsPage } from '@/pages/settings'
import { Screen, SectionsLayout } from './layout'

const rootRoute = createRootRoute({
  component: Screen,
  notFoundComponent: () => <Navigate to="/" replace />,
})

const sectionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'sections',
  component: SectionsLayout,
})

const routeTree = rootRoute.addChildren([
  sectionsRoute.addChildren([
    createRoute({ getParentRoute: () => sectionsRoute, path: '/', component: SchedulePage }),
    createRoute({ getParentRoute: () => sectionsRoute, path: '/doctors', component: DoctorsPage }),
    createRoute({
      getParentRoute: () => sectionsRoute,
      path: '/documents',
      component: DocumentsPage,
    }),
  ]),
  createRoute({ getParentRoute: () => rootRoute, path: '/settings', component: SettingsPage }),
])

// Адреса вида /medcard/#/doctors: GitHub Pages отдаёт только готовые файлы,
// и без # обновление страницы внутри раздела показало бы ошибку 404.
export const router = createRouter({ routeTree, history: createHashHistory() })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
