import { motion } from 'motion/react'
import { useState } from 'react'
import { Hero } from '../components/Hero'
import { ProjectCard } from '../components/ProjectCard'
import { Button, Reveal, SectionHeading } from '../components/ui'
import { ClosingCTA } from '../components/Layout'
import { projects } from '../data'

const disciplines = [
  ['01', 'Product & UI/UX Design', 'Shaping interfaces and flows that make complex ideas feel clear and effortless.', 'M10 50 L50 10 L90 50 L50 90 Z'],
  ['02', 'Visual & Brand Identity', 'Marks, type and systems that give an idea a recognisable voice.', 'M50 10a40 40 0 1 0 0.1 0zM50 30a20 20 0 1 1-0.1 0z'],
  ['03', 'Web Development', 'Building responsive, considered interfaces with React, Vite and modern CSS.', 'M20 30 L5 50 L20 70M80 30 L95 50 L80 70M58 20 L42 80'],
  ['04', 'Motion & Interaction Design', 'Movement as a language: transitions, feedback and small moments of delight.', 'M5 70 Q 30 5 50 50 T 95 30'],
]

const layout = [
  'md:col-span-7', 'md:col-span-5 md:mt-40', 'md:col-span-5 md:-mt-10', 'md:col-span-7 md:mt-24', 'md:col-span-8 md:col-start-3',
]
const aspects = ['aspect-[4/3]', 'aspect-[4/5]', 'aspect-[4/5]', 'aspect-[4/3]', 'aspect-[16/10]']

export default function Home() {
  const [hot, setHot] = useState<number | null>(null)
  return (
    <>
      <Hero />
      <section className="bg-obsidian px-5 py-28 md:px-10 md:py-44">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading index="01" label="Portfolio" title="Selected Work" text="A collection of ideas brought to life through design, technology and experimentation." />
          <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-12">
            {projects.map((p, i) => <ProjectCard key={p.id} p={p} index={i} aspect={aspects[i % aspects.length]} className={layout[i % layout.length]} />)}
          </div>
          <div className="mt-24 flex justify-center"><Button to="/work" variant="ghost">View All Projects</Button></div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-28 text-obsidian md:px-10 md:py-44">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading light index="02" label="Disciplines" title="Creative Disciplines" text="Different tools, one way of thinking: curious, precise and detail-minded." />
          <div className="mt-20 grid border-l border-t border-obsidian/15 md:grid-cols-2">
            {disciplines.map((d, i) => (
              <Reveal key={d[0]} delay={i * 0.08}>
                <div onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)} className="group relative h-full overflow-hidden border-b border-r border-obsidian/15 p-8 md:p-12">
                  <motion.div className="absolute inset-0 bg-obsidian" initial={false} animate={{ y: hot === i ? '0%' : '101%' }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} />
                  <div className="relative transition-colors duration-500 group-hover:text-ivory">
                    <div className="flex items-start justify-between">
                      <span className="label text-violet">{d[0]}</span>
                      <svg viewBox="0 0 100 100" className="size-16 fill-none stroke-current transition-transform duration-700 group-hover:rotate-[20deg] group-hover:scale-110 group-hover:stroke-lavender" strokeWidth="2"><path d={d[3]} /></svg>
                    </div>
                    <h3 className="mt-16 font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl">{d[1]}</h3>
                    <p className="mt-4 max-w-sm text-graphite transition-colors duration-500 group-hover:text-silver">{d[2]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-soft px-5 py-28 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal><p className="label mb-6 text-lavender">03 — About</p></Reveal>
            <Reveal delay={0.1}><h2 className="h-mega text-[clamp(2.6rem,6vw,5.5rem)]">Curiosity is where everything begins.</h2></Reveal>
            <Reveal delay={0.2}><p className="mt-8 max-w-lg text-lg leading-relaxed text-silver">I move between interface design, brand identity, front-end code and motion. Each discipline sharpens the others, and I'm drawn to the questions that sit between them. I'm currently studying Astronomy and Astrophysics at the University of Nairobi, which keeps my curiosity pointed at the sky.</p></Reveal>
            <Reveal delay={0.3}><div className="mt-10"><Button to="/about">Discover More About Me</Button></div></Reveal>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-obsidian" data-cursor="Portrait">
              <img src="/portrait.jpg" alt="Portrait of Job Muli Kathuma" className="absolute inset-0 size-full object-cover object-[50%_6%]" /><div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-obsidian/60 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>
      <ClosingCTA />
    </>
  )
}
