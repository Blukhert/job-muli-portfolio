import { Discovery } from '@/components/Discovery'
import { getOpportunities } from '@/lib/opportunities'

export default function OpportunitiesPage({ query }: { query: URLSearchParams }) {
  const opportunities = getOpportunities()
  const params = { q: query.get('q') ?? undefined, location: query.get('location') ?? undefined }
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
          Opportunity directory
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#081426] sm:text-5xl">
          Find your next move.
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Search demonstration opportunities across Kenya. Filters run instantly and browsing never
          requires an account.
        </p>
      </div>
      <Discovery
        opportunities={opportunities}
        initialQuery={params.q}
        initialLocation={params.location}
      />
    </main>
  )
}
