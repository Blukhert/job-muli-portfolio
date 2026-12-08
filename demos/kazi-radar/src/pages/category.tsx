import NotFound from './notfound'
import { Discovery } from '@/components/Discovery'
import { getOpportunities } from '@/lib/opportunities'

const content: Record<string, { title: string; eyebrow: string; copy: string; accent: string }> = {
  'kazi-fresh': {
    title: 'Kazi Fresh',
    eyebrow: 'Start somewhere strong',
    copy: 'Entry-level opportunities for graduates, career starters and people making a fresh move.',
    accent: 'bg-[#d9ff70]',
  },
  'student-radar': {
    title: 'Student Radar',
    eyebrow: 'Learn by doing',
    copy: 'Internships, industrial attachments and student-friendly part-time work.',
    accent: 'bg-[#b7e4ff]',
  },
  'remote-radar': {
    title: 'Remote Radar',
    eyebrow: 'Work beyond borders',
    copy: 'Remote jobs and digital gigs that can be done from Kenya.',
    accent: 'bg-[#dccbff]',
  },
  'professional-radar': {
    title: 'Professional Radar',
    eyebrow: 'Your experience counts',
    copy: 'Experienced, leadership and specialised opportunities across sectors.',
    accent: 'bg-[#ffd6ad]',
  },
  'quick-gigs': {
    title: 'Quick Gigs',
    eyebrow: 'Short work. Real value.',
    copy: 'Temporary work, project contracts and short-term assignments.',
    accent: 'bg-[#ffcabf]',
  },
}

export default function CategoryPage({ slug }: { slug: string }) {
  const current = content[slug]
  if (!current) return <NotFound />
  const opportunities = getOpportunities()
  return (
    <main>
      <section className={`${current.accent} border-b border-black/10`}>
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#385000]">
            {current.eyebrow}
          </p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight text-[#081426] sm:text-6xl">
            {current.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#24384d]">{current.copy}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Discovery opportunities={opportunities} category={slug} />
      </section>
    </main>
  )
}
