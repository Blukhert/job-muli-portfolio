import { SubmissionForm } from '@/components/SubmissionForm'

export default function SubmitPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
          Community submissions
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#081426] sm:text-5xl">
          Put a legitimate opportunity on our radar.
        </h1>
        <p className="mt-5 leading-7 text-slate-600">
          Organisations and community members can share opportunities for review. Our team checks
          the source, deadline and application path before any publication decision.
        </p>
        <div className="mt-8 border-l-2 border-[#b6f216] pl-5 text-sm leading-6 text-slate-600">
          KAZI RADAR never charges job seekers to access listings and never guarantees employment.
        </div>
      </div>
      <SubmissionForm />
    </main>
  )
}
