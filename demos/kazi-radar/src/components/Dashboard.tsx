'use client'
import Link from 'next/link'
import { useState } from 'react'
import type { OpportunityView } from '@/lib/opportunities'

export function Dashboard({ opportunities }: { opportunities: OpportunityView[] }) {
  const [tab, setTab] = useState<'overview' | 'workflow' | 'analytics'>('overview')
  const [toast, setToast] = useState('')
  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }
  const expired = opportunities.filter((x) => +new Date(x.deadline) < Date.now()).length
  return (
    <main className="min-h-screen bg-[#eef0e9]">
      {toast && (
        <div className="fixed right-5 top-24 z-50 rounded-md bg-[#081426] px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
              Operations
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#081426]">Radar control room</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="#"
              className="rounded-md bg-[#b6f216] px-5 py-3 text-sm font-bold text-[#081426]"
            >
              + Create opportunity
            </Link>
            <Link
              href="#"
              className="rounded-md bg-[#081426] px-5 py-3 text-sm font-bold text-white"
            >
              Open secure CMS
            </Link>
          </div>
        </div>
        <div className="mb-7 flex gap-1 overflow-x-auto rounded-lg bg-white p-1">
          {(['overview', 'workflow', 'analytics'] as const).map((x) => (
            <button
              type="button"
              key={x}
              onClick={() => setTab(x)}
              className={`rounded-md px-5 py-2.5 text-sm font-semibold capitalize ${tab === x ? 'bg-[#081426] text-white' : 'text-slate-600'}`}
            >
              {x}
            </button>
          ))}
        </div>
        {tab === 'overview' && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <Metric label="Published" value={opportunities.length} trend="+12% this month" />
              <Metric label="Pending submissions" value={8} trend="Needs triage" />
              <Metric label="Awaiting verification" value={5} trend="2 high priority" />
              <Metric label="Expired" value={expired} trend="Archive review" />
              <Metric label="Subscribers" value="4,820" trend="+186 this week" />
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-[#081426]">Weekly publishing activity</h2>
                  <span className="text-xs text-slate-400">Demonstration analytics</span>
                </div>
                <div className="mt-8 flex h-52 items-end justify-between gap-3">
                  {[42, 66, 52, 88, 73, 94, 64].map((h, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-2">
                      <div className="w-full rounded-t bg-[#b6f216]" style={{ height: `${h}%` }} />
                      <span className="text-xs text-slate-400">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-bold text-[#081426]">Queue health</h2>
                <div className="mt-6 grid gap-5">
                  <Progress label="Source checked" value={74} />
                  <Progress label="Within SLA" value={86} />
                  <Progress label="Deadlines current" value={93} />
                </div>
                <button
                  onClick={() => setTab('workflow')}
                  className="mt-7 w-full rounded-md border border-slate-300 py-2.5 text-sm font-semibold"
                >
                  Review workflow
                </button>
              </div>
            </div>
            <Recent opportunities={opportunities} notify={notify} />
          </>
        )}
        {tab === 'workflow' && <Workflow opportunities={opportunities} notify={notify} />}
        {tab === 'analytics' && <Analytics opportunities={opportunities} />}
      </div>
    </main>
  )
}
function Metric({ label, value, trend }: { label: string; value: string | number; trend: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-extrabold text-[#081426]">{value}</p>
      <p className="mt-2 text-xs font-semibold text-[#668a00]">{trend}</p>
    </div>
  )
}
function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-[#8bb900]" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
function Recent({
  opportunities,
  notify,
}: {
  opportunities: OpportunityView[]
  notify: (x: string) => void
}) {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 p-5">
        <h2 className="font-bold text-[#081426]">Recent opportunities</h2>
        <Link href="#" className="text-sm font-bold text-[#557800]">
          Manage all →
        </Link>
      </div>
      <div className="divide-y divide-slate-100">
        {opportunities.slice(0, 5).map((x) => (
          <div key={x.id} className="grid items-center gap-3 p-5 sm:grid-cols-[1fr_auto_auto]">
            <div>
              <p className="font-semibold text-[#081426]">{x.title}</p>
              <p className="text-xs text-slate-500">
                {x.organisation} · {x.location}
              </p>
            </div>
            <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Published
            </span>
            <button
              onClick={() => notify('Quick actions are available in the secure CMS.')}
              className="text-left text-sm font-bold sm:text-right"
            >
              •••
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
function Workflow({
  opportunities,
  notify,
}: {
  opportunities: OpportunityView[]
  notify: (x: string) => void
}) {
  const stages = [
    'Discovered',
    'Awaiting review',
    'Source checked',
    'Approved',
    'Published',
    'Expired / archived',
  ]
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {stages.map((stage, i) => (
          <div key={stage} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex justify-between">
              <p className="text-xs font-bold text-[#081426]">
                {i + 1}. {stage}
              </p>
              <span className="text-xs text-slate-400">
                {i === 4 ? opportunities.length : [3, 5, 4, 2, 0, 7][i]}
              </span>
            </div>
            {opportunities.slice(i, i + 2).map((x) => (
              <button
                type="button"
                onClick={() => notify(`${x.title}: open the secure CMS to change workflow status.`)}
                key={x.id}
                className="mt-4 w-full rounded-lg border border-slate-200 p-3 text-left"
              >
                <p className="text-xs font-semibold">{x.title}</p>
                <p className="mt-1 text-[11px] text-slate-400">{x.organisation}</p>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
        <strong>Verification rule:</strong> Submission never equals verification. A listing can only
        display “Source checked” after an editor advances it through the source-check stage.
      </div>
    </div>
  )
}
function Analytics({ opportunities }: { opportunities: OpportunityView[] }) {
  const categories = [...new Set(opportunities.map((x) => x.category))]
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-[#081426]">Most popular categories</h2>
        <div className="mt-6 grid gap-4">
          {categories.map((x, i) => (
            <Progress key={x} label={x.replace('-', ' ')} value={85 - i * 11} />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-[#081426]">Platform signals</h2>
        <div className="mt-6 grid grid-cols-2 gap-4">
          {[
            ['Application-link CTR', '18.4%'],
            ['Telegram growth', '+12.6%'],
            ['Searches this week', '8,240'],
            ['Saved opportunities', '1,306'],
          ].map(([x, y]) => (
            <div key={x} className="rounded-lg bg-[#eef0e9] p-4">
              <p className="text-2xl font-extrabold">{y}</p>
              <p className="mt-1 text-xs text-slate-500">{x}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-slate-400">
          Demonstration analytics. Production event tracking and Telegram Bot API are not
          configured.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
        <h2 className="font-bold text-[#081426]">Top search trends</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            'graduate trainee',
            'remote data analyst',
            'attachment Nairobi',
            'NGO jobs',
            'customer support',
            'Mombasa logistics',
          ].map((x, i) => (
            <span
              key={x}
              className="rounded-full bg-[#efffc5] px-4 py-2 text-sm font-semibold text-[#466500]"
            >
              {i + 1}. {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
