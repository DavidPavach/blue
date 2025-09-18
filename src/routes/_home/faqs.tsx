import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/faqs')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/faqs"!</div>
}
