import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Availability, Button, Lines, Reveal } from './ui'

/* Architectural composition of layered planes, responding to the pointer */
function Architecture() {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const a = useTransform(mx, v => v * -24), b = useTransform(mx, v => v * 14), c = useTransform(my, v => v * 18)
  return (
    <div className="absolute inset-0" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5) }}>
      <div className="absolute right-[-10%] top-[10%] size-[720px] max-w-[120vw] rounded-full bg-violet/20 blur-[130px] drift" />
      <motion.svg style={{ x: a, y: c }} className="absolute right-[-6%] top-[8%] h-[78%] w-[62%] min-w-[420px] opacity-90" viewBox="0 0 600 700" fill="none" aria-hidden>
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7957FF" /><stop offset="1" stopColor="#171A2D" /></linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F2F0EA" stopOpacity=".95" /><stop offset="1" stopColor="#A6A6B0" stopOpacity=".2" /></linearGradient>
        </defs>
        <path d="M300 40 540 180v280L300 600 60 460V180z" stroke="#A99AFF" strokeOpacity=".35" />
        <path d="M300 110 480 215v210L300 530 120 425V215z" fill="url(#g1)" fillOpacity=".55" stroke="#A99AFF" strokeOpacity=".5" />
        <path d="M300 110 480 215 300 320 120 215z" fill="url(#g2)" fillOpacity=".12" stroke="#F2F0EA" strokeOpacity=".4" />
        <path d="M300 320v210M120 215v210M480 215v210" stroke="#F2F0EA" strokeOpacity=".25" />
        <path d="M300 40V110M60 180l60 35M540 180l-60 35" stroke="#A99AFF" strokeOpacity=".4" />
        <circle cx="300" cy="320" r="5" fill="#fff" />
      </motion.svg>
      <motion.div style={{ x: b }} className="absolute bottom-[14%] right-[8%] hidden h-52 w-40 rounded-t-full border border-ivory/25 bg-gradient-to-b from-ivory/15 to-transparent md:block" />
      <motion.div style={{ x: a }} className="absolute bottom-[26%] right-[30%] hidden size-24 rounded-full bg-gradient-to-br from-lavender to-violet shadow-float md:block" />
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian px-5 pb-16 pt-32 md:px-10">
      <div className="grain absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <Architecture />
      <div className="relative mx-auto w-full max-w-[1440px]">
        <Reveal><p className="label mb-8 flex items-center gap-4 text-lavender"><span className="h-px w-12 bg-lavender" />Independent Digital Creative</p></Reveal>
        <Lines className="h-mega text-[clamp(2.9rem,9.2vw,9.5rem)]" lines={['Designing ideas.', <span key="b" className="text-lavender font-light italic">Building experiences.</span>, 'Exploring possibilities.']} delay={0.2} />
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <Reveal delay={0.7} className="md:col-span-5"><p className="text-lg leading-relaxed text-silver md:text-xl">I'm Job, a multidisciplinary creative working at the intersection of design, technology and visual storytelling.</p></Reveal>
          <Reveal delay={0.85} className="md:col-span-7 md:col-start-7">
            <div className="flex flex-wrap items-center gap-4"><Button to="/work">Explore My Work</Button><Button to="/contact" variant="ghost">Let's Connect</Button></div>
            <div className="mt-8"><Availability /></div>
          </Reveal>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-silver md:flex"><span className="label !text-[0.65rem]">Scroll</span><span className="h-10 w-px bg-gradient-to-b from-lavender to-transparent" /></div>
    </section>
  )
}
