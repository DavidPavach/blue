import { createFileRoute } from '@tanstack/react-router';

//Component
import About from '@/pages/About';

export const Route = createFileRoute('/_home/about')({
  validateSearch: (search: Record<string, unknown>) => ({
        page: search.page as string | undefined,
    }),
    component: RouteComponent,
})

function RouteComponent() {
  return <About />
}
