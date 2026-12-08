import Link from 'next/link'
import { OpportunityCard } from '@/components/OpportunityCard'
import { SearchHero } from '@/components/SearchHero'
import { getOpportunities } from '@/lib/opportunities'

const streams = [
  ['kazi-fresh', 'Kazi Fresh', 'Newly discovered, recently verified', '01'],
  ['student-radar', 'Student Radar', 'Attachments, internships, graduate trainees', '02'],
  ['remote-radar', 'Remote Radar', 'Verified remote roles and digital gigs', '03'],
  ['professional-radar', 'Professional Radar', 'Specialised, senior and permanent careers', '04'],
  ['quick-gigs', 'Quick Gigs', 'Short-term contracts and casual work', '05'],
] as const

const checks = [
  'Source checked and verified',
  'Organisation independently identified',
  'Original application link confirmed',
  'Deadline validated and monitored',
  'No application fees requested',
]

export default function HomePage() {
  const opportunities = getOpportunities()
  const featured = opportunities.filter((item) => item.featured).slice(0, 3)
  const recent = opportunities.slice(0, 4)
  return (
    <main>
      {/* Hero: calm, centred, with a faint radar behind the headline */}
      <section className="relative overflow-hidden bg-[#f8f7f3]">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          className="pointer-events-none absolute left-1/2 top-[-18rem] w-[56rem] -translate-x-1/2 text-[#081426] opacity-[0.07]"
        >
          {[380, 300, 220, 140, 60].map((r) => (
            <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="currentColor" strokeWidth="2" />
          ))}
          <path d="M400 400 L400 20 A380 380 0 0 1 669 131 Z" fill="#b6f216" opacity="0.9" />
        </svg>
        <div className="relative mx-auto max-w-5xl px-5 pb-12 pt-16 text-center lg:px-8 lg:pt-24">
          <p className="animate-rise mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#047857]">
            <span className="size-1.5 rounded-full bg-[#047857]" />
            Find opportunities. Know what&apos;s real.
          </p>
          <h1 className="animate-rise mx-auto mt-7 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-[-.045em] text-[#081426] [animation-delay:60ms] sm:text-6xl lg:text-7xl">
            Your next opportunity is closer than you think.
          </h1>
          <p className="animate-rise mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 [animation-delay:120ms]">
            One reliable place for Kenyan jobs, internships, attachments, remote work and short-term
            gigs, reviewed, organised and easy to discover.
          </p>
          <div className="animate-rise mx-auto mt-10 max-w-3xl text-left [animation-delay:180ms]">
            <SearchHero />
          </div>
          <ul className="animate-rise mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 [animation-delay:240ms]">
            {['Source checked', 'Deadlines monitored', 'Never pay to apply'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-[#047857] text-[11px] text-white">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-16 lg:px-8 lg:pb-20">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[.18em] text-slate-500">Pick your radar</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {streams.map(([slug, title, copy, n], i) => (
              <Link
                key={slug}
                href={`/categories/${slug}`}
                className={`group flex min-h-40 flex-col rounded-xl border p-5 transition hover:-translate-y-1 ${
                  i === 0
                    ? 'border-[#081426] bg-[#081426] text-white'
                    : 'border-slate-200 bg-white text-[#081426] hover:border-slate-300'
                }`}
              >
                <span className={`text-sm font-bold ${i === 0 ? 'text-[#b6f216]' : 'text-slate-400'}`}>{n}</span>
                <h2 className="mt-auto text-lg font-bold">{title}</h2>
                <p className={`mt-1 text-sm leading-5 ${i === 0 ? 'text-slate-300' : 'text-slate-600'}`}>{copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <Heading
          eyebrow="On our radar"
          title="Featured opportunities"
          copy="High-signal roles selected for relevance, clarity and timely deadlines."
          href="/opportunities"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {featured.map((item) => (
            <OpportunityCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Radar Score: the trust idea, shown rather than described */}
      <section className="bg-[#081426] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#b6f216]">Opportunity Radar Score</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Know what&apos;s real before you apply.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-300">
              Every listing is checked before it is published and shows what was verified, so you
              can judge it quickly and apply at the original source.
            </p>
            <ul className="mt-8 grid gap-3">
              {checks.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="grid size-6 place-items-center rounded-full bg-[#b6f216] text-xs font-bold text-[#081426]">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <Gauge value={96} />
            <p className="-mt-2 text-5xl font-extrabold text-[#b6f216]">
              96<span className="text-2xl text-slate-400"> / 100</span>
            </p>
            <p className="mt-2 text-sm font-bold uppercase tracking-[.16em] text-white">High signal / trusted</p>
            <p className="mx-auto mt-5 max-w-sm text-xs leading-5 text-slate-400">
              Example score for a demo listing. A score communicates listing quality. It is not a
              guarantee of employment or against fraud.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-24">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#047857]">How it works</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#081426]">
            Less searching.
            <br />
            Better signals.
          </h2>
          <p className="mt-5 max-w-md leading-7 text-slate-600">
            We gather opportunities from official sources and organise the information you need to
            decide what deserves your time.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['01', 'We discover', 'Our editorial team monitors employer websites and official sources.'],
            ['02', 'We review', 'Sources, deadlines and application routes are checked before publishing.'],
            ['03', 'You act', 'Search here or receive optional Telegram alerts, then apply at the original source.'],
          ].map(([n, title, copy]) => (
            <div key={n} className="border-t-2 border-[#081426] pt-5">
              <span className="text-sm font-bold text-[#047857]">{n}</span>
              <h3 className="mt-8 text-xl font-bold text-[#081426]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24">
        <Heading
          eyebrow="Just published"
          title="Fresh on the radar"
          copy="Recently added opportunities across Kenya and remote."
          href="/opportunities"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {recent.map((item) => (
            <OpportunityCard key={item.id} item={item} compact />
          ))}
        </div>
      </section>

      {/* Telegram band with a sample alert */}
      <section className="bg-[#b6f216]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#2f4a00]">Get the signal first</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl">
              Opportunities, delivered to Telegram.
            </h2>
            <p className="mt-3 max-w-xl text-[#2e4610]">
              Optional alerts with the title, employer, location, deadline and official application
              link. The full directory always remains available here.
            </p>
            <Link href="/telegram" className="mt-7 inline-block rounded-md bg-[#081426] px-6 py-3.5 text-sm font-bold text-white">
              See Telegram alerts
            </Link>
          </div>
          <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-xs font-bold uppercase tracking-wide text-[#047857]">⚡ Kazi Fresh</p>
            <p className="mt-2 text-lg font-bold text-[#081426]">Field Enumerators</p>
            <p className="mt-1 text-sm text-slate-600">Northstar Social Research | Multiple counties</p>
            <p className="text-sm text-slate-600">Entry level | Temporary | Deadline in 1 day</p>
            <p className="mt-3 text-xs font-bold text-[#047857]">VERIFICATION: Source checked</p>
            <p className="mt-3 text-[11px] text-slate-400">Sample alert with fictional data</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#047857]">Weekly briefing</p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#081426]">The opportunity edit.</h2>
              <p className="mt-2 text-slate-600">A concise weekly email. No spam, no paid listings disguised as advice.</p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
              <input required type="email" placeholder="you@example.com" className="min-w-0 flex-1 rounded-md border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#047857]" />
              <button className="rounded-md bg-[#081426] px-6 py-3 text-sm font-bold text-white">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

function Gauge({ value }: { value: number }) {
  const angle = -90 + (180 * value) / 100
  return (
    <svg viewBox="0 0 200 118" className="mx-auto w-72" role="img" aria-label={`Radar score ${value} out of 100`}>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="18" strokeLinecap="butt" />
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#047857" strokeWidth="18" pathLength="100" strokeDasharray={`${value} 100`} />
      <path d="M20 100 A80 80 0 0 1 100 20" fill="none" stroke="#b6f216" strokeWidth="18" pathLength="50" strokeDasharray="50 50" opacity="0.9" />
      <g transform={`rotate(${angle} 100 100)`}>
        <line x1="100" y1="100" x2="100" y2="34" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="100" r="9" fill="#ffffff" />
    </svg>
  )
}

function Heading({ eyebrow, title, copy, href }: { eyebrow: string; title: string; copy: string; href?: string }) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-[#047857]">{eyebrow}</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-xl text-slate-600">{copy}</p>
      </div>
      {href && (
        <Link href={href} className="text-sm font-bold text-[#047857]">
          View all →
        </Link>
      )}
    </div>
  )
}
