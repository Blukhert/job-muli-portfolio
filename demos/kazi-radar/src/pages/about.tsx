export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-18 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
            About KAZI RADAR
          </p>
          <h1 className="mt-3 max-w-4xl text-5xl font-extrabold tracking-tight text-[#081426] sm:text-6xl">
            Opportunity shouldn&apos;t be hard to find.
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-9 text-slate-600">
            KAZI RADAR is building a clear, trusted discovery layer for employment and career
            opportunities across Kenya.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-12 px-5 py-16 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
        <h2 className="text-3xl font-extrabold text-[#081426]">Our editorial promise</h2>
        <div className="space-y-7 leading-7 text-slate-700">
          <p>
            We collect, organise and review opportunities from official employer websites and other
            attributable sources. We publish only the information available from those sources and
            mark missing salary or qualification details as undisclosed rather than inventing them.
          </p>
          <p>
            A “Source checked” badge means our team reviewed the listed source and application
            route. It is not a guarantee of employment, employer conduct, or selection. Candidates
            should always confirm details with the original employer.
          </p>
          <p>
            KAZI RADAR does not request payment to access listings. Be cautious of recruiters who
            request fees, mobile-money transfers, passwords or unnecessary identity documents before
            a formal process.
          </p>
          <div className="rounded-xl bg-[#081426] p-6 text-white">
            <h3 className="text-xl font-bold">Controlled-launch note</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              The opportunities currently shown are clearly labelled demonstration data. Telegram
              automation is not yet connected. This demo simulates submissions
              and accounts in your browser only; future Bot API notifications and richer analytics require launch
              configuration.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
