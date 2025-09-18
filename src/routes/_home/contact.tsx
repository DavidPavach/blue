import { createFileRoute } from '@tanstack/react-router';

//Components
import Contact from "@/pages/Contact";

export const Route = createFileRoute('/_home/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Contact />
}
