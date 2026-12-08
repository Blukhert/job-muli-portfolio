'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function SearchHero() {
  const router = useRouter()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const go = () => {
    const params = new URLSearchParams()
    if (keyword) params.set('q', keyword)
    if (location) params.set('location', location)
    router.push(`/opportunities?${params}`)
  }
  return (
    <div className="rounded-xl bg-white p-2 border border-slate-200 shadow-[0_20px_60px_rgba(8,20,38,0.10)]">
      <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr_auto]">
        <label className="flex items-center gap-3 rounded-lg px-4 py-3 ring-1 ring-slate-200 sm:ring-0">
          <span className="text-slate-400">⌕</span>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && go()}
            className="min-w-0 flex-1 bg-transparent text-sm text-[#081426] outline-none placeholder:text-slate-400"
            placeholder="Position, keyword or organisation"
          />
        </label>
        <label className="flex items-center gap-3 rounded-lg border-slate-200 px-4 py-3 ring-1 ring-slate-200 sm:border-l sm:ring-0">
          <span className="text-slate-400">◎</span>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && go()}
            className="min-w-0 flex-1 bg-transparent text-sm text-[#081426] outline-none placeholder:text-slate-400"
            placeholder="Location or remote"
          />
        </label>
        <button
          type="button"
          onClick={go}
          className="rounded-lg bg-[#b6f216] px-6 py-3 text-sm font-bold text-[#081426] transition hover:bg-[#d8ff72]"
        >
          Explore opportunities
        </button>
      </div>
    </div>
  )
}
