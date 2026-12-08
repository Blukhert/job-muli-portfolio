import { Lines, Reveal } from '../components/ui'
import { ClosingCTA } from '../components/Layout'

const tools = [['Design', ['Figma', 'Adobe / Affinity tools', 'Inkscape']], ['Code', ['React', 'Vite', 'HTML', 'CSS', 'JavaScript']], ['Motion & 3D', ['Blender', 'Cavalry']]] as const
const expertise = ['Product & UI/UX Design', 'Visual & Brand Identity', 'Graphic Design', 'Web Development', 'Motion & Interaction', 'Creative Technology']
const journey = [['Now', 'Independent digital creative', 'Working across design, development and motion on personal and freelance projects.'], ['Ongoing', 'BSc, University of Nairobi', 'Studying Astronomy and Astrophysics. Graduation expected 2028.'], ['Venture', 'KiNDRD, Creative Resin Workshop', '__KINDRD__'], ['Next', 'Aiming to grow my portfolio', '']]

const kindrd = {
  tagline: 'Turning Creativity Into Something Tangible.',
  meta: [['Project type', 'Creative entrepreneurship / Product design / Workshop facilitation'], ['Role', 'Founder, Creative Director & Workshop Facilitator']],
  overview: 'KiNDRD was a hands-on creative workshop initiative focused on introducing students to resin art, creative experimentation and product making. Through guided practical sessions, participants explored the process of transforming raw resin materials into personalised decorative pieces, developing their creativity, patience and practical skills.',
  responsibilities: ['Developed the workshop concept and creative direction.', 'Designed the visual identity and product aesthetic.', 'Organised materials, moulds and production resources.', 'Facilitated hands-on resin-making sessions.', 'Managed workshop logistics and participant engagement.', 'Explored product development and creative entrepreneurship.'],
  focus: 'The initiative explored the intersection of art, craftsmanship, design and entrepreneurship, with an emphasis on making creativity accessible through practical experiences.',
  outcome: "Successfully piloted the workshop at Mang'u Elite Primary School, engaging approximately 90 students in a hands-on creative experience.",
  skills: ['Creative Direction', 'Product Design', 'Workshop Facilitation', 'Entrepreneurship', 'Visual Identity', 'Project Management', 'Material Experimentation'],
  images: [
    { src: '/kindrd/resin-letters-trays.jpg', alt: 'Alphabet and number moulds with cast resin letters in many colours and glitter' },
    { src: '/kindrd/resin-letters-closeup.jpg', alt: 'Close-up of silicone moulds with finished glitter resin letters and numbers' },
  ],
}

function KindrdCard() {
  return (
    <div className="ml-10 mb-12 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <p className="font-accent text-xl text-lavender">{kindrd.tagline}</p>
      <dl className="mt-6 grid gap-5 sm:grid-cols-2">{kindrd.meta.map(([k, v]) => <div key={k}><dt className="label text-silver">{k}</dt><dd className="mt-1.5">{v}</dd></div>)}</dl>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {kindrd.images.map(im => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />)}
      </div>
      <h4 className="label mt-8 text-lavender">Overview</h4>
      <p className="mt-3 leading-relaxed text-silver">{kindrd.overview}</p>
      <h4 className="label mt-8 text-lavender">Key responsibilities</h4>
      <ul className="mt-3 grid gap-2.5 text-silver">{kindrd.responsibilities.map(r => <li key={r} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet" />{r}</li>)}</ul>
      <h4 className="label mt-8 text-lavender">Creative focus</h4>
      <p className="mt-3 leading-relaxed text-silver">{kindrd.focus}</p>
      <h4 className="label mt-8 text-lavender">Outcome</h4>
      <p className="mt-3 leading-relaxed text-ivory">{kindrd.outcome}</p>
      <h4 className="label mt-8 text-lavender">Skills demonstrated</h4>
      <ul className="mt-3 flex flex-wrap gap-2">{kindrd.skills.map(sk => <li key={sk} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-ivory">{sk}</li>)}</ul>
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-obsidian px-5 pb-24 pt-44 md:px-10">
        <div className="absolute -right-32 top-20 size-[520px] rounded-full bg-violet/20 blur-[120px] drift" />
        <div className="relative mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-6 text-lavender">About</p></Reveal>
          <Lines className="h-mega text-[clamp(3.2rem,10vw,10rem)]" lines={['Behind the pixels', <span key="x" className="font-light italic text-lavender">and possibilities.</span>]} />
          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-5"><div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-obsidian"><img src="/portrait.jpg" alt="Portrait of Job Muli Kathuma" className="absolute inset-0 size-full object-cover object-[50%_6%]" /><div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-obsidian/60 to-transparent" /></div></Reveal>
            <Reveal delay={0.1} className="md:col-span-6 md:col-start-7 md:pt-10">
              <p className="text-2xl leading-snug md:text-3xl">I'm Job Muli Kathuma, an independent digital creative based in Kenya.</p>
              <p className="mt-6 text-lg leading-relaxed text-silver">My work lives between disciplines: product and interface design, brand identity, front-end development and motion. I like projects where the idea, the visuals and the code all have to work together.</p>
              <p className="mt-4 text-lg leading-relaxed text-silver">Outside of design, I study Astronomy and Astrophysics, a field that keeps teaching me to look closer and think bigger.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-5 py-28 text-obsidian md:px-10 md:py-44">
        <div className="mx-auto max-w-[1100px] text-center">
          <Reveal><p className="label mb-8 text-violet">Creative philosophy</p></Reveal>
          <Reveal delay={0.1}><blockquote className="font-display text-[clamp(1.9rem,4.4vw,4rem)] font-medium leading-[1.1] tracking-tight">“Good design is more than appearance. It's the ability to <span className="text-violet">understand a problem</span>, explore possibilities and create something meaningful.”</blockquote></Reveal>
        </div>
      </section>

      <section className="bg-obsidian px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4"><p className="label mb-4 text-lavender">Expertise</p><h2 className="h-mega text-[clamp(2.4rem,5vw,4.5rem)]">What I do</h2></Reveal>
          <ul className="md:col-span-7 md:col-start-6">{expertise.map((e, i) => <Reveal key={e}><li className="group flex items-baseline gap-6 border-b border-white/10 py-5"><span className="label text-violet">0{i + 1}</span><span className="font-display text-2xl tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">{e}</span></li></Reveal>)}</ul>
        </div>
      </section>

      <section className="bg-soft px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-4 text-lavender">Toolkit</p><h2 className="h-mega text-[clamp(2.4rem,5vw,4.5rem)]">Tools & technologies</h2></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {tools.map(([g, items], k) => (
              <Reveal key={g} delay={k * 0.1}><div className="h-full rounded-[28px] border border-white/10 bg-white/[0.03] p-8"><p className="label mb-8 text-silver">{g}</p><div className="flex flex-wrap gap-2.5">{items.map(t => <span key={t} className="rounded-full border border-white/15 px-4 py-2 font-accent transition-colors hover:border-violet hover:bg-violet/20">{t}</span>)}</div></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5"><p className="label mb-4 text-lavender">Journey & education</p><h2 className="h-mega text-[clamp(2.4rem,5vw,4.5rem)]">The path so far</h2></Reveal>
          <div className="relative md:col-span-6 md:col-start-7">
            <div className="absolute bottom-2 left-[5px] top-2 w-px bg-white/15" />
            {journey.map(([w, t, d]) => <Reveal key={t}><div className="relative pb-12 pl-10"><span className="absolute left-0 top-2 size-[11px] rounded-full bg-violet" /><p className="label text-lavender">{w}</p><h3 className="mt-2 font-display text-2xl tracking-tight">{t}</h3>{d && d !== '__KINDRD__' && <p className="mt-2 text-silver">{d}</p>}</div>{d === '__KINDRD__' && <KindrdCard />}</Reveal>)}
            <Reveal><div className="ml-10 rounded-[28px] border border-violet/40 bg-violet/10 p-8"><p className="label text-lavender">Education</p><h3 className="mt-3 font-display text-2xl">University of Nairobi</h3><p className="text-silver">Astronomy and Astrophysics</p><p className="mt-3 font-accent">Expected graduation: 2028</p></div></Reveal>
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  )
}
