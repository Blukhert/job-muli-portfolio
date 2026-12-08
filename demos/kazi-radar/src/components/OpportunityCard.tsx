'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { OpportunityView } from '@/lib/opportunities'

const categoryLabels: Record<string, string> = {
  'kazi-fresh': 'Kazi Fresh',
  'student-radar': 'Student Radar',
  'remote-radar': 'Remote Radar',
  'professional-radar': 'Professional Radar',
  'quick-gigs': 'Quick Gigs',
}

export function OpportunityCard({
  item,
  compact = false,
}: {
  item: OpportunityView
  compact?: boolean
}) {
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('kazi-radar-saved') ?? '[]') as string[]
    setSaved(list.includes(item.id))
  }, [item.id])
  const toggleSave = () => {
    const list = JSON.parse(localStorage.getItem('kazi-radar-saved') ?? '[]') as string[]
    const next = list.includes(item.id) ? list.filter((id) => id !== item.id) : [...list, item.id]
    localStorage.setItem('kazi-radar-saved', JSON.stringify(next))
    setSaved(next.includes(item.id))
  }
  const days = Math.ceil((new Date(item.deadline).getTime() - Date.now()) / 86400000)
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(7,24,45,0.04)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_40px_rgba(7,24,45,0.09)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#081426] font-bold text-[#b6f216]">
            {item.organisation.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-700">{item.organisation}</p>
            <p className="text-xs text-slate-500">{item.location}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleSave}
          aria-label={saved ? 'Unsave opportunity' : 'Save opportunity'}
          className={`grid size-9 shrink-0 place-items-center rounded-md border transition ${saved ? 'border-[#9fcc20] bg-[#efffc5] text-[#3f5f00]' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
        >
          {saved ? '★' : '☆'}
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#efffc5] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#466500]">
          {categoryLabels[item.category] ?? item.category}
        </span>
        {item.demoData && (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700">
            Demo data
          </span>
        )}
      </div>
      <Link
        href={`/opportunities/${item.slug}`}
        className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#081426] group-hover:text-[#315000]"
      >
        {item.title}
      </Link>
      {!compact && (
        <p className="mb-5 line-clamp-2 text-sm leading-6 text-slate-600">{item.summary}</p>
      )}
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>{item.employmentType}</span>
        <span>{item.workMode}</span>
        <span>{item.experienceLevel}</span>
        {item.salary && <span className="font-semibold text-slate-700">{item.salary}</span>}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-700">● Source checked</span>
        <span className={days < 5 ? 'font-semibold text-red-600' : 'text-slate-500'}>
          {days > 0 ? `${days} days left` : 'Deadline passed'}
        </span>
      </div>
    </article>
  )
}
