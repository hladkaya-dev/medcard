import '@fontsource-variable/nunito'
import './styles.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nProvider } from '@/shared/i18n'
import { router } from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    // No retries here: getJson itself keeps trying while the server wakes up.
    // "always": the server may be on this computer, which works without the internet.
    queries: { retry: false, networkMode: 'always' },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>
    </QueryClientProvider>
  </StrictMode>,
)
