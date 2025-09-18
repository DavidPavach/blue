import { createFileRoute } from '@tanstack/react-router';

//Components
import Shop from "@/pages/Shop";

export const Route = createFileRoute('/shop')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Shop />
}
