'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Brand } from './Brand'

const links = [
  ['/opportunities', 'Opportunities'],
  ['/categories/kazi-fresh', 'Categories'],
  ['/resources', 'Career Resources'],
  ['/about', 'About'],
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#f8f7f3]/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition hover:text-[#486a00] ${pathname.startsWith(href) ? 'text-[#486a00]' : 'text-slate-600'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/submit"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-[#081426] hover:bg-white"
          >
            Submit a vacancy
          </Link>
          <Link
            href="/account"
            className="rounded-md bg-[#081426] px-4 py-2 text-sm font-semibold text-white hover:bg-[#102d50]"
          >
            Sign in
          </Link>
        </div>
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-md border border-slate-300 md:hidden"
        >
          <span className="text-xl">{open ? '×' : '≡'}</span>
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-[#f8f7f3] px-5 py-5 md:hidden">
          <nav className="grid gap-1">
            {links.map(([href, label]) => (
              <Link
                onClick={() => setOpen(false)}
                key={href}
                href={href}
                className="rounded-md px-3 py-3 font-medium hover:bg-white"
              >
                {label}
              </Link>
            ))}
            <Link
              onClick={() => setOpen(false)}
              href="/submit"
              className="rounded-md px-3 py-3 font-medium hover:bg-white"
            >
              Submit a vacancy
            </Link>
            <Link
              onClick={() => setOpen(false)}
              href="/account"
              className="mt-2 rounded-md bg-[#081426] px-4 py-3 text-center font-semibold text-white"
            >
              Sign in
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#081426] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2">
          <div className="mb-4 flex items-center gap-3 text-white">
            <span className="grid size-9 place-items-center rounded-md bg-[#b6f216] text-sm font-bold text-[#081426]">
              KR
            </span>
            <span className="font-bold">KAZI RADAR</span>
          </div>
          <p className="max-w-md text-sm leading-6">
            Opportunity shouldn&apos;t be hard to find. Kenya-focused discovery for jobs,
            internships, attachments, remote work and short-term gigs.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Platform</h3>
          <div className="grid gap-3 text-sm">
            <Link href="/opportunities">Browse opportunities</Link>
            <Link href="/telegram">Telegram</Link>
            <Link href="/submit">Submit a vacancy</Link>
            <Link href="/dashboard">Operations dashboard</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Trust</h3>
          <div className="grid gap-3 text-sm">
            <Link href="/resources?topic=safety">Scam awareness</Link>
            <Link href="/about">About & disclaimer</Link>
            <span>Contact</span>
            <span>Privacy</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-slate-400">
        © 2026 KAZI RADAR. Demonstration platform. Never pay for access to a job listing.
      </div>
    </footer>
  )
}
