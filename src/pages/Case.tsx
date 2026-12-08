import { useEffect, useState } from 'react'
import { Cover } from '../components/Covers'
import { Lines, Reveal, Arrow } from '../components/ui'
import { Link } from '../router'
import { projects } from '../data'
import { ClosingCTA } from '../components/Layout'

const process = [
  ['Research', 'Understanding the audience, context and constraints.'],
  ['Ideation', 'Sketching directions and testing concepts quickly.'],
  ['Wireframing', 'Structuring layout, flow and hierarchy.'],
  ['Visual development', 'Defining type, colour, motion and detail.'],
  ['Final implementation', 'Refining and shipping the finished piece.'],
]

// Live embed with an in-page "Enlarge" mode: the same iframe expands to fill the viewport (no reload),
// so people can scroll the demo comfortably. Esc or Close returns to the page.
function EmbedFrame({ src, title, caption }: { src: string; title: string; caption?: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [open])
  const btn = 'label rounded-full border border-white/20 px-4 py-2 text-ivory transition-colors hover:bg-white/10'
  return (
    <figure>
      <div className="aspect-[4/5] w-full md:aspect-[16/10]">
        <div className={open ? 'fixed inset-0 z-[90] flex flex-col bg-obsidian' : 'flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-obsidian'}>
          {open && (
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
              <span className="label truncate text-silver">{title}</span>
              <div className="flex shrink-0 gap-2">
                <a href={src} target="_blank" rel="noopener noreferrer" className={btn}>New tab ↗</a>
                <button type="button" onClick={() => setOpen(false)} className={btn}>Close (Esc)</button>
              </div>
            </div>
          )}
          <iframe src={src} title={title} loading="lazy" style={{ cursor: 'auto' }} className="block min-h-0 w-full flex-1 bg-white" />
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="label text-silver">{caption}</span>
        <span className="flex gap-3">
          <button type="button" onClick={() => setOpen(true)} className="label text-lavender hover:text-white">Enlarge ⤢</button>
          <a href={src} target="_blank" rel="noopener noreferrer" className="label text-lavender hover:text-white">Open in new tab ↗</a>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Case({ id }: { id: string }) {
  const i = Math.max(0, projects.findIndex(p => p.id === id))
  const p = projects[i], next = projects[(i + 1) % projects.length]
  const meta = [['Category', p.category], ['Year', p.year], ['Role', p.role], ['Type', p.type]]
  const d = p.detail ?? {}
  const steps = d.process ?? process
  const ph = (t: string) => <p className="text-silver leading-relaxed">{t}</p>
  return (
    <>
      <section className="bg-obsidian px-5 pb-16 pt-40 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Link to="/work" className="label inline-flex items-center gap-2 text-silver hover:text-white">← All work</Link>
          <Lines className="h-mega mt-8 text-[clamp(3.5rem,13vw,13rem)]" lines={[p.title]} />
          <Reveal delay={0.2}><p className="mt-4 font-accent text-xl text-lavender md:text-2xl">{p.subtitle}</p></Reveal>
          <Reveal delay={0.3}><div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-[28px] md:aspect-[21/10]"><Cover id={p.id} /></div></Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <dl className="grid grid-cols-2 gap-8 md:col-span-5">{meta.map(([k, v]) => <div key={k}><dt className="label text-silver">{k}</dt><dd className="mt-2 font-display text-lg">{v}</dd></div>)}</dl>
            <div className="md:col-span-6 md:col-start-7"><p className="label mb-4 text-lavender">Overview</p><p className="text-xl leading-relaxed md:text-2xl">{p.desc}</p></div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-28 text-obsidian md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1440px] gap-20 md:grid-cols-2">
          {[['The Challenge', d.challenge ?? 'Describe the problem this project set out to address: who it was for, what was missing, and what made it difficult. (Editable placeholder.)'], ['The Approach', d.approach ?? 'Explain the creative and technical thinking: the decisions made, the tools chosen, and why. (Editable placeholder.)']].map(([t, b], k) => (
            <Reveal key={t} delay={k * 0.1}><p className="label mb-4 text-violet">0{k + 1}</p><h2 className="h-mega text-[clamp(2.4rem,5vw,4.5rem)]">{t}</h2><p className="mt-6 max-w-md text-lg leading-relaxed text-graphite">{b}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-obsidian px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-4 text-lavender">03</p><h2 className="h-mega text-[clamp(2.4rem,6vw,5.5rem)]">Design Process</h2></Reveal>
          <ol className="mt-16 border-t border-white/10">
            {steps.map(([t, desc], n) => (
              <Reveal key={t}><li className="group grid items-baseline gap-2 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:gap-6">
                <span className="label text-violet md:col-span-1">0{n + 1}</span>
                <h3 className="font-display text-3xl tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:col-span-6 md:text-5xl">{t}</h3>
                <div className="md:col-span-5">{ph(desc)}</div>
              </li></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-soft px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-4 text-lavender">04</p><h2 className="h-mega text-[clamp(2.4rem,6vw,5.5rem)]">Final Outcome</h2></Reveal>
          {d.logo || d.images || d.embed ? (
            <div className="mt-16 grid gap-6 md:grid-cols-12">
              {d.embed && <div className="md:col-span-12"><EmbedFrame src={d.embed.src} title={d.embed.title} caption={d.embed.caption} /></div>}
              {d.images?.map(im => <Reveal key={im.src} className="md:col-span-12"><figure><img src={im.src} alt={im.alt} className={`w-full rounded-[28px] ${im.narrow ? 'mx-auto max-w-3xl' : ''}`} loading="lazy" />{im.caption && <figcaption className="label mt-3 text-silver">{im.caption}</figcaption>}</figure></Reveal>)}
              {d.video && <Reveal className="md:col-span-12"><figure><video src={d.video.src} poster={d.video.poster} autoPlay muted loop playsInline preload="metadata" className="w-full rounded-[28px]" />{d.video.caption && <figcaption className="label mt-3 text-silver">{d.video.caption}</figcaption>}</figure></Reveal>}
              {d.logo && <Reveal className="md:col-span-12"><div className="grid aspect-[16/9] place-items-center overflow-hidden rounded-[28px] bg-white"><img src={d.logo} alt={`${p.title} logo`} className="max-h-[85%] w-[70%] max-w-[760px] object-contain" /></div></Reveal>}
              {d.symbols && <Reveal className="md:col-span-12"><div className="overflow-hidden rounded-[28px] bg-[#c9e6ac] p-4 md:p-8"><img src={d.symbols} alt="Symbol breakdown: seed, human form and multi-collaboration shape" className="w-full" /></div></Reveal>}
              {d.palette && <Reveal className={d.typeface || d.variations ? 'md:col-span-7' : 'md:col-span-12'}><div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-4">{d.palette.map(c => <div key={c.hex} className="flex aspect-[3/4] flex-col justify-end rounded-2xl border border-white/10 p-4" style={{ background: c.hex, color: parseInt(c.hex.slice(1, 3), 16) * 0.3 + parseInt(c.hex.slice(3, 5), 16) * 0.59 + parseInt(c.hex.slice(5, 7), 16) * 0.11 > 150 ? '#000' : '#fff' }}><p className="font-display text-sm">{c.name}</p><p className="label !text-[0.65rem] opacity-80">{c.hex}</p><p className="mt-2 text-xs opacity-80">{c.use}</p></div>)}</div></Reveal>}
              {(d.typeface || d.variations) && <Reveal delay={0.1} className="md:col-span-5"><div className="flex h-full flex-col justify-between gap-8 rounded-[28px] bg-graphite p-8">
                {d.typeface && <div><p className="label text-silver">Typeface / {d.typeface.name}</p><p className="mt-4 text-6xl tracking-tight md:text-7xl" style={{ fontFamily: d.typeface.family ?? "Bahnschrift, 'DIN Alternate', 'Barlow Semi Condensed', sans-serif" }}>{d.typeface.sample}</p><p className="mt-4 text-silver">{d.typeface.note}</p></div>}
                {d.variations && <div><p className="label mb-3 text-silver">{d.listTitle ?? 'Logo variations'}</p><ul className="space-y-1 text-ivory">{d.variations.map(v => <li key={v}>{v}</li>)}</ul></div>}
              </div></Reveal>}
            </div>
          ) : (<>
          <div className="mt-16 grid gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-12"><div className="relative aspect-[16/9] overflow-hidden rounded-[28px]"><Cover id={p.id} /></div></Reveal>
            <Reveal className="md:col-span-5"><div className="relative aspect-square overflow-hidden rounded-[28px] bg-graphite"><div className="absolute inset-0 scale-150"><Cover id={p.id} /></div></div></Reveal>
            <Reveal delay={0.1} className="md:col-span-7"><div className="relative aspect-[7/5] overflow-hidden rounded-[28px] bg-navy"><div className="absolute inset-0 scale-[2.2] origin-top-right"><Cover id={p.id} /></div></div></Reveal>
          </div>
          <p className="mt-6 text-sm text-silver">Replace with final screenshots, application previews and design assets.</p></>)}
        </div>
      </section>

      <section className="bg-ivory px-5 py-28 text-obsidian md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5"><p className="label mb-4 text-violet">05</p><h2 className="h-mega text-[clamp(2.4rem,5vw,4.5rem)]">Reflection</h2></Reveal>
          <div className="grid gap-10 md:col-span-6 md:col-start-7 md:grid-cols-2">
            <Reveal><h3 className="label mb-3">What I learned</h3><p className="leading-relaxed text-graphite">{d.learned ?? 'Add key lessons from this project. (Editable placeholder.)'}</p></Reveal>
            <Reveal delay={0.1}><h3 className="label mb-3">What I'd improve</h3><p className="leading-relaxed text-graphite">{d.improve ?? 'Add what could be refined next time. (Editable placeholder.)'}</p></Reveal>
          </div>
        </div>
      </section>

      <Link to={`/work/${next.id}`} data-cursor="Next" className="group relative block overflow-hidden bg-obsidian px-5 py-28 md:px-10 md:py-40">
        <div className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60"><Cover id={next.id} /></div>
        <div className="relative mx-auto max-w-[1440px]">
          <p className="label mb-6 text-lavender">Next Project</p>
          <div className="flex items-end justify-between gap-6"><h2 className="h-mega text-[clamp(3rem,11vw,11rem)] transition-transform duration-700 group-hover:translate-x-4">{next.title}</h2><Arrow className="hidden size-20 shrink-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 md:block" /></div>
          <p className="mt-4 font-accent text-xl text-silver">{next.subtitle}</p>
        </div>
      </Link>
      <ClosingCTA />
    </>
  )
}
