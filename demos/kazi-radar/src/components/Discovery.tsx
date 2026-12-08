'use client'

import { useMemo, useState } from 'react'
import type { OpportunityView } from '@/lib/opportunities'
import { OpportunityCard } from './OpportunityCard'

export function Discovery({
  opportunities,
  initialQuery = '',
  initialLocation = '',
  category,
}: {
  opportunities: OpportunityView[]
  initialQuery?: string
  initialLocation?: string
  category?: string
}) {
  const [q, setQ] = useState(initialQuery)
  const [location, setLocation] = useState(initialLocation)
  const [type, setType] = useState('')
  const [mode, setMode] = useState('')
  const [experience, setExperience] = useState('')
  const [industry, setIndustry] = useState('')
  const [salary, setSalary] = useState('')
  const [deadline, setDeadline] = useState('')
  const [sort, setSort] = useState('newest')
  const [shown, setShown] = useState(6)
  const filtered = useMemo(() => {
    const now = Date.now()
    return opportunities
      .filter((item) => {
        const haystack =
          `${item.title} ${item.organisation} ${item.summary} ${item.industry}`.toLowerCase()
        const salaryNumber = Number((item.salary ?? '').replace(/\D/g, '').slice(0, 6)) || 0
        const days = (new Date(item.deadline).getTime() - now) / 86400000
        return (
          (!category || item.category === category) &&
          (!q || haystack.includes(q.toLowerCase())) &&
          (!location ||
            `${item.location} ${item.county}`.toLowerCase().includes(location.toLowerCase())) &&
          (!type || item.employmentType === type) &&
          (!mode || item.workMode === mode) &&
          (!experience || item.experienceLevel === experience) &&
          (!industry || item.industry === industry) &&
          (!salary || salaryNumber >= Number(salary)) &&
          (!deadline || days <= Number(deadline))
        )
      })
      .sort((a, b) =>
        sort === 'deadline'
          ? +new Date(a.deadline) - +new Date(b.deadline)
          : +new Date(b.createdAt) - +new Date(a.createdAt),
      )
  }, [
    opportunities,
    q,
    location,
    type,
    mode,
    experience,
    industry,
    salary,
    deadline,
    sort,
    category,
  ])
  const clear = () => {
    setQ('')
    setLocation('')
    setType('')
    setMode('')
    setExperience('')
    setIndustry('')
    setSalary('')
    setDeadline('')
    setShown(6)
  }
  const active = [q, location, type, mode, experience, industry, salary, deadline].filter(Boolean)
  const industries = [...new Set(opportunities.map((item) => item.industry))]
  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1.5fr_1fr_auto]">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="rounded-md border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7ba300]"
          placeholder="Search title, employer or keyword"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-md border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7ba300]"
          placeholder="County, city or remote"
        />
        <button
          type="button"
          className="rounded-md bg-[#081426] px-6 py-3 text-sm font-bold text-white"
        >
          Search
        </button>
      </div>
      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside>
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-[#081426]">Filters</h2>
              {active.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs font-semibold text-[#557800]"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="grid gap-4">
              <Filter
                label="Employment type"
                value={type}
                set={setType}
                options={[
                  'Full-time',
                  'Part-time',
                  'Contract',
                  'Internship',
                  'Attachment',
                  'Temporary',
                  'Gig',
                ]}
              />
              <Filter
                label="Work setup"
                value={mode}
                set={setMode}
                options={['Onsite', 'Hybrid', 'Remote']}
              />
              <Filter
                label="Experience"
                value={experience}
                set={setExperience}
                options={['Student', 'Entry level', 'Mid level', 'Senior', 'Executive']}
              />
              <Filter label="Industry" value={industry} set={setIndustry} options={industries} />
              <Filter
                label="Minimum salary"
                value={salary}
                set={setSalary}
                options={[
                  ['30000', 'KES 30,000+'],
                  ['50000', 'KES 50,000+'],
                  ['100000', 'KES 100,000+'],
                ]}
              />
              <Filter
                label="Deadline"
                value={deadline}
                set={setDeadline}
                options={[
                  ['7', 'Within 7 days'],
                  ['14', 'Within 14 days'],
                  ['30', 'Within 30 days'],
                ]}
              />
            </div>
          </div>
        </aside>
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              <strong className="text-[#081426]">{filtered.length}</strong> opportunities found
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="newest">Newest first</option>
              <option value="deadline">Deadline soonest</option>
              <option value="relevance">Most relevant</option>
            </select>
          </div>
          {active.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {active.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#efffc5] px-3 py-1 text-xs font-semibold text-[#466500]"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
          {filtered.length ? (
            <>
              <div className="grid gap-5 xl:grid-cols-2">
                {filtered.slice(0, shown).map((item) => (
                  <OpportunityCard key={item.id} item={item} />
                ))}
              </div>
              {shown < filtered.length && (
                <button
                  type="button"
                  onClick={() => setShown(shown + 6)}
                  className="mx-auto mt-8 block rounded-md border border-[#081426] px-6 py-3 text-sm font-bold text-[#081426]"
                >
                  Load more opportunities
                </button>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="mb-2 text-4xl">⌕</p>
              <h3 className="text-xl font-bold text-[#081426]">
                No opportunities match these filters
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Try a broader keyword, another location or clear your filters.
              </p>
              <button
                type="button"
                onClick={clear}
                className="mt-5 rounded-md bg-[#081426] px-5 py-2.5 text-sm font-bold text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function Filter({
  label,
  value,
  set,
  options,
}: {
  label: string
  value: string
  set: (value: string) => void
  options: (string | [string, string])[]
}) {
  return (
    <label className="grid gap-1.5 text-xs font-semibold text-slate-600">
      {label}
      <select
        value={value}
        onChange={(e) => set(e.target.value)}
        className="rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-700"
      >
        <option value="">All</option>
        {options.map((item) => {
          const [value, text] = Array.isArray(item) ? item : [item, item]
          return (
            <option key={value} value={value}>
              {text}
            </option>
          )
        })}
      </select>
    </label>
  )
}
