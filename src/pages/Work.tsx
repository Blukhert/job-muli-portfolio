import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { Lines, Reveal, Button } from '../components/ui'
import { ClosingCTA } from '../components/Layout'
import { filters, projects } from '../data'

const shapes = ['aspect-[4/3]', 'aspect-[4/5]', 'aspect-[1/1]', 'aspect-[16/10]', 'aspect-[4/5]']
const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7', 'md:col-span-6']

export default function Work() {
  const [f, setF] = useState('All')
  const list = projects.filter(p => f === 'All' || p.filter.includes(f))
  return (
    <>
      <section className="bg-obsidian px-5 pb-12 pt-44 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-6 text-lavender">Index / {String(projects.length).padStart(2, '0')} projects</p></Reveal>
          <Lines className="h-mega text-[clamp(4rem,15vw,15rem)]" lines={['Work', <span key="a" className="font-light italic text-lavender">& Experiments</span>]} />
          <Reveal delay={0.4}><p className="mt-10 max-w-xl text-lg text-silver md:text-xl">Interfaces, identities and experiments, each one a different question about how ideas can be seen and felt.</p></Reveal>
          <div role="tablist" aria-label="Filter projects" className="mt-14 flex flex-wrap gap-2 border-t border-white/10 pt-8">
            {filters.map(x => (
              <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)} className={`relative rounded-full px-5 py-2.5 font-display text-sm transition-colors min-h-11 ${f === x ? 'text-white' : 'text-silver hover:text-white'}`}>
                {f === x && <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-violet" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{x}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="min-h-[60vh] bg-obsidian px-5 py-16 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <AnimatePresence mode="wait">
            <motion.div key={f} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="grid gap-x-10 gap-y-20 md:grid-cols-12">
              {list.map((p, i) => <ProjectCard key={p.id} p={p} index={i} aspect={shapes[i % 5]} className={`${spans[i % 5]} ${i % 2 ? 'md:mt-24' : ''}`} />)}
              {list.length === 0 && (
                <div className="col-span-12 grid place-items-center rounded-[28px] border border-dashed border-white/20 py-28 text-center">
                  <div className="mb-6 size-16 rounded-full border border-lavender/50 grid place-items-center"><span className="size-2 rounded-full bg-violet pulse-dot" /></div>
                  <h3 className="font-display text-3xl tracking-tight">Nothing here yet.</h3>
                  <p className="mt-2 max-w-sm text-silver">No {f} projects have been added. Something is probably in progress.</p>
                  <div className="mt-8"><Button variant="ghost" onClick={() => setF('All')}>Show all work</Button></div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <ClosingCTA />
    </>
  )
}
