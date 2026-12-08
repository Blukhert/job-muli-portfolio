import { Dashboard } from '@/components/Dashboard'
import { getOpportunities } from '@/lib/opportunities'
export default function DashboardPage() {
  return <Dashboard opportunities={getOpportunities()} />
}
