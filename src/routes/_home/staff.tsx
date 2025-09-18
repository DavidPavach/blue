import { createFileRoute } from '@tanstack/react-router';

//Components
import StaffProfile from "@/pages/Staff";

export const Route = createFileRoute('/_home/staff')({
  validateSearch: (search: Record<string, unknown>) => ({
        name: search.name as string | undefined,
    }),
    component: RouteComponent,
})

function RouteComponent() {
  return <StaffProfile />
}
