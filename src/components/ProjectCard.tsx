import { motion } from 'motion/react'
import type { Project } from '../data'
import { Link } from '../router'
import { Arrow } from './ui'
import { Cover } from './Covers'

export function ProjectCard({ p, index = 0, aspect = 'aspect-[4/3]', className = '' }: { p: Project; index?: number; aspect?: string; className?: string }) {
  return (
    <motion.article className={className} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}>
      <Link to={`/work/${p.id}`} className="group block" data-cursor="View" aria-label={`View ${p.title}`}>
        <div className={`relative ${aspect} overflow-hidden rounded-[28px] bg-soft`}>
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"><Cover id={p.id} /></div>
          <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/30" />
          <span className="absolute left-5 top-5 rounded-full bg-obsidian/70 px-3.5 py-1.5 label !text-[0.68rem] text-ivory backdrop-blur">{p.category}</span>
          <span className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-ivory text-obsidian opacity-0 -translate-x-3 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"><Arrow /></span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className="font-display text-3xl md:text-4xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">{p.title}</h3>
            <p className="mt-1 font-accent text-lavender">{p.subtitle}</p>
            <p className="mt-3 max-w-md text-silver leading-relaxed">{p.desc}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="label text-silver">{p.year}</p>
            <p className="mt-3 label text-ivory inline-flex items-center gap-2 border-b border-transparent group-hover:border-violet transition-colors">View Project</p>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
