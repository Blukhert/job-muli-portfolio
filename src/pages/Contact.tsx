import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button, Lines, Reveal } from '../components/ui'
import { socials } from '../data'

type Errs = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '' })
  const [errs, setErrs] = useState<Errs>({})
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }) }
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const n: Errs = {}
    if (!v.name.trim()) n.name = 'Please tell me your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) n.email = 'Enter a valid email address.'
    if (!v.subject.trim()) n.subject = 'Add a short subject.'
    if (v.message.trim().length < 10) n.message = 'A few more words, please (10+ characters).'
    setErrs(n)
    if (Object.keys(n).length) return
    setState('loading')
    try {
      // Web3Forms forwards the message to the email address the access key was created with.
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          name: v.name, email: v.email, subject: `Portfolio: ${v.subject}`, message: v.message,
          from_name: 'Portfolio contact form', botcheck: '',
        }),
      })
      const data = await res.json()
      setState(data.success ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }
  const field = (k: keyof typeof v, label: string, type = 'text', area = false) => {
    const cls = `peer w-full border-0 border-b bg-transparent pb-3 pt-7 text-lg outline-none transition-colors placeholder-transparent ${errs[k] ? 'border-[#ff6b81]' : 'border-white/20 focus:border-violet'}`
    return (
      <div className="relative">
        {area ? <textarea id={k} rows={4} placeholder={label} value={v[k]} onChange={set(k)} className={`${cls} resize-none`} aria-invalid={!!errs[k]} />
          : <input id={k} type={type} placeholder={label} value={v[k]} onChange={set(k)} className={cls} aria-invalid={!!errs[k]} />}
        <label htmlFor={k} className="label pointer-events-none absolute left-0 top-0 !text-[0.7rem] text-silver transition-colors peer-focus:text-lavender">{label}</label>
        <AnimatePresence>{errs[k] && <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mt-2 text-sm text-[#ff8da0]">{errs[k]}</motion.p>}</AnimatePresence>
      </div>
    )
  }
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-obsidian px-5 pb-28 pt-44 md:px-10">
        <div className="absolute -left-40 bottom-0 size-[560px] rounded-full bg-violet/20 blur-[130px] drift-slow" />
        <div className="relative mx-auto max-w-[1440px]">
          <Reveal><p className="label mb-6 text-lavender">Contact</p></Reveal>
          <Lines className="h-mega text-[clamp(3.2rem,9.5vw,9.5rem)]" lines={["Let's create", <span key="m" className="font-light italic text-lavender">something meaningful.</span>]} />
          <div className="mt-16 grid gap-16 md:grid-cols-12">
            <Reveal delay={0.3} className="md:col-span-5">
              <p className="text-lg leading-relaxed text-silver md:text-xl">Have a project, opportunity or interesting idea? I'd love to hear about it.</p>
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {socials.map(s => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4 font-display text-lg transition-colors hover:text-lavender">{s.name}<span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span></a></li>)}
              </ul>
            </Reveal>
            <Reveal delay={0.4} className="md:col-span-6 md:col-start-7">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:p-10">
                {state === 'done' ? (
                  <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center" role="status">
                    <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-violet"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="m5 12 5 5 9-10" /></svg></div>
                    <h2 className="font-display text-3xl tracking-tight">Message sent.</h2>
                    <p className="mx-auto mt-3 max-w-xs text-silver">Thank you, {v.name.split(' ')[0]}. I'll get back to you soon.</p>
                    <div className="mt-8"><Button variant="ghost" onClick={() => { setV({ name: '', email: '', subject: '', message: '' }); setState('idle') }}>Send another</Button></div>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} noValidate className="space-y-7">
                    {field('name', 'Name')}{field('email', 'Email', 'email')}{field('subject', 'Subject')}{field('message', 'Message', 'text', true)}
                    {state === 'error' && <p role="alert" className="text-sm text-[#ff8da0]">Something went wrong and your message was not sent. Please try again in a moment.</p>}
                    <Button type="submit" loading={state === 'loading'}>{state === 'loading' ? 'Sending' : 'Send Message'}</Button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
