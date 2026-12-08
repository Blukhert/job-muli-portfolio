import { motion, useMotionValue, useSpring, useReducedMotion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from '../router'

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 15 15 3M6 3h9v9" /></svg>
)

/* Magnetic CTA: button or link that leans toward the pointer */
export function Button({ to, href, children, variant = 'primary', onClick, type, disabled, loading }: {
  to?: string; href?: string; children: React.ReactNode; variant?: 'primary' | 'ghost' | 'light'
  onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; loading?: boolean
}) {
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })
  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  const leave = () => { x.set(0); y.set(0) }
  const styles = {
    primary: 'bg-violet text-white hover:bg-[#8b6dff]',
    ghost: 'border border-white/20 text-ivory hover:border-lavender hover:text-white',
    light: 'bg-obsidian text-ivory hover:bg-violet',
  }[variant]
  const cls = `group inline-flex items-center gap-3 rounded-full px-7 py-4 font-display text-[0.95rem] font-medium tracking-tight transition-colors duration-300 min-h-12 disabled:opacity-40 disabled:pointer-events-none ${styles}`
  const inner = <>{loading ? <span className="size-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : null}{children}<Arrow className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></>
  return (
    <motion.span style={{ x, y }} onPointerMove={move} onPointerLeave={leave} className="inline-block" data-cursor="link">
      {to ? <Link to={to} className={cls}>{inner}</Link>
        : href ? <a href={href} className={cls}>{inner}</a>
        : <button type={type ?? 'button'} onClick={onClick} disabled={disabled || loading} className={cls}>{inner}</button>}
    </motion.span>
  )
}

/* Scroll-triggered line reveal */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function Lines({ lines, className = '', delay = 0 }: { lines: React.ReactNode[]; className?: string; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <h1 ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className="block" initial={{ y: '110%' }} animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
        </span>
      ))}
    </h1>
  )
}

export function SectionHeading({ index, label, title, text, light = false }: { index: string; label: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 items-end">
      <Reveal className="md:col-span-7">
        <p className={`label mb-5 flex items-center gap-3 ${light ? 'text-violet' : 'text-lavender'}`}><span>{index}</span><span className="h-px w-10 bg-current" />{label}</p>
        <h2 className="h-mega text-[clamp(2.8rem,7vw,6.5rem)]">{title}</h2>
      </Reveal>
      {text && <Reveal delay={0.15} className="md:col-span-4 md:col-start-9"><p className={`text-lg leading-relaxed ${light ? 'text-graphite' : 'text-silver'}`}>{text}</p></Reveal>}
    </div>
  )
}

export function Availability({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-accent text-sm text-ivory ${compact ? '' : 'backdrop-blur'}`}>
      <span className="size-2 rounded-full bg-violet pulse-dot" />Available for opportunities
    </span>
  )
}

export function Cursor() {
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 })
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 })
  const [big, setBig] = useState(false)
  const [label, setLabel] = useState('')
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const ok = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setFine(ok); if (!ok) return
    document.documentElement.classList.add('has-cursor')
    const mv = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = (e.target as HTMLElement).closest('[data-cursor],a,button') as HTMLElement | null
      setBig(!!t); setLabel(t?.dataset.cursor && t.dataset.cursor !== 'link' ? t.dataset.cursor : '')
    }
    window.addEventListener('pointermove', mv)
    return () => { window.removeEventListener('pointermove', mv); document.documentElement.classList.remove('has-cursor') }
  }, [x, y])
  if (!fine) return null
  return (
    <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-normal">
      <motion.div animate={{ width: label ? 84 : big ? 52 : 12, height: label ? 84 : big ? 52 : 12 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center font-display text-xs uppercase tracking-widest text-white ${big ? 'bg-violet/80 backdrop-blur-sm' : 'bg-lavender'}`}>
        {label}
      </motion.div>
    </motion.div>
  )
}
