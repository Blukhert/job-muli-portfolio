'use client'
import { useMemo, useState } from 'react'
const resources = [
  ['CV preparation', 'Build a Kenyan-ready CV that recruiters can scan quickly.', 'CV', '8 min'],
  [
    'Cover letter templates',
    'Adaptable structures for graduate and experienced applications.',
    'Applications',
    '6 min',
  ],
  [
    'Interview preparation',
    'Prepare evidence-led answers without memorising a script.',
    'Interview',
    '10 min',
  ],
  [
    'Online application safety',
    'Protect your identity, money and personal documents online.',
    'Safety',
    '7 min',
  ],
  [
    'Remote work guidance',
    'Evaluate remote offers, contracts, time zones and payment terms.',
    'Remote',
    '9 min',
  ],
  [
    'Internship application guide',
    'Turn coursework and projects into a credible application.',
    'Student',
    '8 min',
  ],
  [
    'Common recruitment scams',
    'Recognise fees, impersonation, fake interviews and urgency tactics.',
    'Safety',
    '12 min',
  ],
  [
    'Application tracking',
    'Use a simple system to follow deadlines, contacts and outcomes.',
    'Organisation',
    '5 min',
  ],
]
export function Resources() {
  const [q, setQ] = useState('')
  const shown = useMemo(
    () =>
      resources.filter((x) => `${x[0]} ${x[1]} ${x[2]}`.toLowerCase().includes(q.toLowerCase())),
    [q],
  )
  return (
    <>
      <div className="mb-10 rounded-xl bg-[#081426] p-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search guides, templates and safety advice"
          className="w-full rounded-lg bg-white px-5 py-4 text-sm outline-none"
        />
      </div>
      {shown.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(([title, copy, category, time], i) => (
            <article
              key={title}
              className="flex min-h-64 flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wide text-[#668a00]">{category}</span>
                <span className="text-slate-400">{time}</span>
              </div>
              <span className="mt-10 text-4xl font-extrabold text-slate-200">0{i + 1}</span>
              <h2 className="mt-auto text-xl font-bold text-[#081426]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              <button className="mt-5 text-left text-sm font-bold text-[#557800]">
                Read guide →
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center">
          <h2 className="text-xl font-bold">No resources found</h2>
          <p className="mt-2 text-sm text-slate-500">Try a broader search term.</p>
        </div>
      )}
    </>
  )
}
