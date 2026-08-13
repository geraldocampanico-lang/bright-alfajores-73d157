import { createFileRoute } from '@tanstack/react-router'
import RoutinePlanner from '../components/RoutinePlanner'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <RoutinePlanner />
}
