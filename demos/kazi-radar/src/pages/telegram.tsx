import Link from 'next/link'
export default function TelegramPage() {
  return (
    <main>
      <section className="bg-[#081426] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-18 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#b6f216]">
              Optional distribution
            </p>
            <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl">
              Your opportunity feed, without the noise.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Telegram is our fastest distribution channel. Joining is optional—every published
              opportunity remains searchable on this website.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="rounded-md bg-[#b6f216] px-6 py-3.5 font-bold text-[#081426]">
                Join Telegram channel
              </a>
              <Link
                href="/opportunities"
                className="rounded-md border border-white/30 px-6 py-3.5 font-bold text-white"
              >
                Browse on the website
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Demo CTA: a live Telegram Bot API connection is not configured yet.
            </p>
          </div>
          <div className="rounded-2xl bg-[#dceaf2] p-4 text-[#081426] shadow-2xl">
            <div className="rounded-xl bg-white p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full bg-[#081426] font-bold text-[#b6f216]">
                  KR
                </div>
                <div>
                  <p className="font-bold">KAZI RADAR</p>
                  <p className="text-xs text-slate-500">Opportunity alert</p>
                </div>
              </div>
              <p className="font-bold">Graduate Trainee — Operations</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Savannah Logistics · Nairobi · Full-time
                <br />
                Entry level · Deadline: 28 June 2026
              </p>
              <div className="mt-4 rounded-md bg-[#efffc5] p-3 text-xs font-semibold text-[#466500]">
                Source checked · Demonstration notification
              </div>
              <button className="mt-4 w-full rounded-md bg-[#2b9fd9] py-3 text-sm font-bold text-white">
                View full opportunity
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-18 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            [
              'Useful, not constant',
              'A curated publishing rhythm, generally morning and early evening on active days.',
            ],
            [
              'The details that matter',
              'Role, employer, location, work setup, deadline and the official application route.',
            ],
            [
              'You stay in control',
              'Mute the channel, browse only on the website, or choose future category-specific feeds.',
            ],
          ].map(([title, copy], i) => (
            <div key={title} className="border-t-2 border-[#081426] pt-5">
              <span className="text-xs font-bold text-[#6f9500]">0{i + 1}</span>
              <h2 className="mt-8 text-xl font-bold text-[#081426]">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
            Coming later
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#081426]">
            Channels tuned to your career.
          </h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              'Kazi Fresh',
              'Student Radar',
              'Remote Radar',
              'Professional Radar',
              'Quick Gigs',
            ].map((x) => (
              <div key={x} className="rounded-lg bg-[#eef0e9] p-4 text-sm font-semibold">
                {x}
                <span className="mt-1 block text-xs font-normal text-slate-500">
                  Future channel
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h3 className="font-bold">Notification preferences</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {['Instant alerts', 'Daily digest', 'Deadline reminders'].map((x, i) => (
                <label
                  key={x}
                  className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm"
                >
                  <input type="checkbox" defaultChecked={i === 1} />
                  {x}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
