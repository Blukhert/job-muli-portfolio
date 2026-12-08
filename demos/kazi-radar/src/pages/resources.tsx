import { Resources } from '@/components/Resources'
export default function ResourcesPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">
          Career resources
        </p>
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight text-[#081426]">
          Better applications start with better information.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Practical, Kenya-relevant guidance for applying safely and presenting your experience
          clearly.
        </p>
      </div>
      <Resources />
    </main>
  )
}
