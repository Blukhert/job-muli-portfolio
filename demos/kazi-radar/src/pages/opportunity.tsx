import Link from 'next/link'
import NotFound from './notfound'
import { OpportunityCard } from '@/components/OpportunityCard'
import { getOpportunities, getOpportunity } from '@/lib/opportunities'

const split = (value?: string | null) =>
  value
    ?.split(/\n|•/)
    .map((x) => x.trim())
    .filter(Boolean) ?? []

export default function OpportunityPage({ slug }: { slug: string }) {
  const [item, all] = [getOpportunity(slug), getOpportunities()]
  if (!item) return <NotFound />
  const similar = all
    .filter(
      (entry) =>
        entry.id !== item.id &&
        (entry.category === item.category || entry.industry === item.industry),
    )
    .slice(0, 3)
  const expired = +new Date(item.deadline) < Date.now()
  return (
    <main>
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <Link href="/opportunities" className="text-sm font-semibold text-[#567900]">
            ← Back to opportunities
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#efffc5] px-3 py-1 text-xs font-bold uppercase text-[#466500]">
                  {item.category.replace('-', ' ')}
                </span>
                {item.demoData && (
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase text-amber-700">
                    Demonstration data
                  </span>
                )}
              </div>
              <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-[#081426] sm:text-5xl">
                {item.title}
              </h1>
              <p className="mt-4 text-xl text-slate-600">{item.organisation}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                <span>{item.location}</span>
                <span>{item.employmentType}</span>
                <span>{item.workMode}</span>
                <span>{item.experienceLevel}</span>
                {item.salary && <strong className="text-[#081426]">{item.salary}</strong>}
              </div>
            </div>
            <div className="grid min-w-56 gap-3">
              <a
                href={item.applicationURL}
                target="_blank"
                rel="noreferrer"
                className={`rounded-md px-6 py-3.5 text-center text-sm font-bold ${expired ? 'pointer-events-none bg-slate-200 text-slate-500' : 'bg-[#b6f216] text-[#081426]'}`}
              >
                {expired ? 'Applications closed' : 'Apply at official source ↗'}
              </a>
              <button className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold">
                ☆ Save opportunity
              </button>
              <button className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold">
                Share opportunity
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_320px] lg:px-8">
        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-9">
          {expired && (
            <div className="mb-8 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
              This opportunity has passed its listed deadline. Confirm with the employer before
              taking any action.
            </div>
          )}
          <Section title="About the opportunity">
            <p>{item.description}</p>
          </Section>
          <ListSection title="Key responsibilities" items={split(item.responsibilities)} />
          <ListSection title="Requirements" items={split(item.requirements)} />
          <ListSection title="Qualifications" items={split(item.qualifications)} />
          <Section title="How to apply">
            <p>{item.applicationInstructions}</p>
            <a
              href={item.applicationURL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-bold text-[#557800] underline"
            >
              Open official application page ↗
            </a>
          </Section>
          <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            <strong>KAZI RADAR shares opportunities for discovery.</strong> Always confirm
            application details through the original employer or official application source.
          </div>
        </article>
        <aside className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-[#081426]">Listing facts</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <Fact
                label="Deadline"
                value={new Date(item.deadline).toLocaleDateString('en-KE', { dateStyle: 'medium' })}
              />
              <Fact
                label="Published"
                value={new Date(item.createdAt).toLocaleDateString('en-KE', {
                  dateStyle: 'medium',
                })}
              />
              <Fact label="Industry" value={item.industry} />
              <Fact
                label="Last source check"
                value={
                  item.lastVerifiedAt
                    ? new Date(item.lastVerifiedAt).toLocaleDateString('en-KE', {
                        dateStyle: 'medium',
                      })
                    : 'Not disclosed'
                }
              />
            </dl>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
            <p className="text-sm font-bold text-emerald-800">● Source checked</p>
            <p className="mt-2 text-sm leading-6 text-emerald-900">
              The source and application route were reviewed. This does not guarantee employment or
              replace your own checks.
            </p>
            {item.employerWebsite && (
              <a href={item.employerWebsite} className="mt-3 block text-sm font-bold underline">
                Employer website ↗
              </a>
            )}
            <a href={item.sourceURL} className="mt-2 block text-sm font-bold underline">
              Original source ↗
            </a>
          </div>
          <button className="w-full rounded-md border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700">
            Report suspicious listing
          </button>
        </aside>
      </div>
      {similar.length > 0 && (
        <section className="border-t border-slate-200 bg-[#eef0e9]">
          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
            <h2 className="mb-7 text-3xl font-extrabold text-[#081426]">Similar opportunities</h2>
            <div className="grid gap-5 lg:grid-cols-3">
              {similar.map((entry) => (
                <OpportunityCard key={entry.id} item={entry} compact />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-9">
      <h2 className="mb-4 text-2xl font-bold text-[#081426]">{title}</h2>
      <div className="whitespace-pre-line leading-7 text-slate-700">{children}</div>
    </section>
  )
}
function ListSection({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <Section title={title}>
      <ul className="grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#87b400]" />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-100 pb-3 last:border-0">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-1 font-semibold text-slate-800">{value}</dd>
    </div>
  )
}
