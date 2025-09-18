import { createFileRoute } from '@tanstack/react-router';

//Components
import Program from '@/pages/Program';

export const Route = createFileRoute('/_home/program')({
  validateSearch: (search: Record<string, unknown>) => ({
        page: search.page as string | undefined,
    }),
    component: RouteComponent,
})

function RouteComponent() {
  return <Program />
}
