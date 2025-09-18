import { createFileRoute } from '@tanstack/react-router';

//Component
import Donate from "@/pages/Donate";

export const Route = createFileRoute('/_home/donate')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Donate />
}
