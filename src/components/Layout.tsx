import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from '../router'
import { Availability, Button, Reveal } from './ui'
import { socials } from '../data'

const links = [['Home', '/'], ['Work', '/work'], ['About', '/about'], ['Contact', '/contact']]

export function Nav({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const active = (to: string) => (to === '/' ? path === '/' : path.startsWith(to))
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
      <nav aria-label="Primary" className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/10 bg-obsidian/70 py-3 pl-6 pr-3 backdrop-blur-xl md:grid md:grid-cols-3">
        <Link to="/" className="font-display text-sm font-semibold tracking-[0.18em]" onClick={() => setOpen(false)}>JOB MULI KATHUMA</Link>
        <ul className="hidden justify-center gap-1 md:flex">
          {links.map(([n, to]) => (
            <li key={to} className="relative">
              <Link to={to} className={`relative z-10 block px-5 py-2 font-display text-sm transition-colors ${active(to) ? 'text-white' : 'text-silver hover:text-white'}`}>{n}</Link>
              {active(to) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-violet/25 ring-1 ring-violet/60" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            </li>
          ))}
        </ul>
        <div className="hidden justify-end md:flex"><Availability compact /></div>
        <button className="grid size-11 place-items-center rounded-full bg-white/5 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="relative block h-3 w-5"><span className={`absolute left-0 h-px w-5 bg-ivory transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} /><span className={`absolute left-0 h-px w-5 bg-ivory transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} /></span>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-auto mt-3 max-w-[1440px] rounded-[28px] border border-white/10 bg-obsidian/95 p-6 backdrop-blur-xl md:hidden">
            {links.map(([n, to], i) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-white/10 py-4">
                <span className="label text-violet">0{i + 1}</span><span className={`font-display text-4xl tracking-tight ${active(to) ? 'text-lavender' : ''}`}>{n}</span>
              </Link>
            ))}
            <div className="mt-6"><Availability compact /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function ClosingCTA({ light = false }: { light?: boolean }) {
  return (
    <section className={`relative overflow-hidden px-5 py-32 md:px-10 md:py-48 ${light ? 'bg-ivory text-obsidian' : 'bg-navy'}`}>
      <div className="absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/25 blur-[120px] drift-slow" />
      <div className="relative mx-auto max-w-[1440px] text-center">
        <Reveal><p className="label mb-8 text-lavender">Next chapter</p></Reveal>
        <Reveal delay={0.1}><h2 className="h-mega mx-auto max-w-5xl text-[clamp(3rem,8.5vw,8rem)]">Have something <span className="font-light italic text-lavender">interesting</span> in mind?</h2></Reveal>
        <Reveal delay={0.2}><p className="mx-auto mt-8 max-w-md text-lg text-silver">Let's turn an idea into something worth experiencing.</p></Reveal>
        <Reveal delay={0.3}><div className="mt-12"><Button to="/contact">Start a Conversation</Button></div></Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian px-5 pb-10 pt-20 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-none tracking-tighter">Job Muli<br />Kathuma</p>
            <p className="mt-5 max-w-sm text-silver">Independent digital creative working across design, technology and visual storytelling.</p>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-5 text-silver">Navigate</p>
            <ul className="space-y-3 font-display text-lg">{links.map(([n, to]) => <li key={to}><Link to={to} className="transition-colors hover:text-lavender">{n}</Link></li>)}</ul>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-5 text-silver">Elsewhere</p>
            <ul className="space-y-3 font-display text-lg">{socials.map(s => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-lavender">{s.name}<span aria-hidden>↗</span></a></li>)}</ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-silver md:flex-row">
          <p>© {new Date().getFullYear()} Job Muli Kathuma. All rights reserved.</p>
          <p>Designed and built with care. Nairobi, Kenya.</p>
        </div>
      </div>
    </footer>
  )
}
