'use client'

import { useActionState } from 'react'
import { submitOpportunity, type ActionResult } from '@/lib/actions'

const initial: ActionResult = { ok: false, message: '' }

export function SubmissionForm() {
  const [state, action, pending] = useActionState(
    async (_: ActionResult, data: FormData) => submitOpportunity(data),
    initial,
  )
  return (
    <form
      action={action}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
    >
      {state.message && (
        <div
          role="status"
          className={`mb-6 rounded-lg p-4 text-sm font-semibold ${state.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}
        >
          {state.message}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="organisation" label="Organisation name" error={state.errors?.organisation} />
        <Field name="position" label="Position" error={state.errors?.position} />
        <Field
          name="location"
          label="Location"
          placeholder="Nairobi, Kisumu, Remote…"
          error={state.errors?.location}
        />
        <label className="grid gap-2 text-sm font-semibold text-[#081426]">
          Employment type
          <select
            name="employmentType"
            required
            className="rounded-md border border-slate-300 bg-white px-4 py-3 font-normal"
          >
            <option value="">Select type</option>
            {[
              'Full-time',
              'Part-time',
              'Contract',
              'Internship',
              'Attachment',
              'Temporary',
              'Gig',
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Field name="salary" label="Salary (optional)" placeholder="Only if disclosed" />
        <Field
          name="deadline"
          label="Application deadline"
          type="date"
          error={state.errors?.deadline}
        />
        <Field
          name="applicationURL"
          label="Official application URL"
          type="url"
          error={state.errors?.applicationURL}
        />
        <Field name="contactName" label="Contact person" error={state.errors?.contactName} />
        <Field
          name="contactEmail"
          label="Contact email"
          type="email"
          error={state.errors?.contactEmail}
        />
        <label className="grid gap-2 text-sm font-semibold text-[#081426] sm:col-span-2">
          Description
          <textarea
            name="description"
            required
            rows={6}
            className="rounded-md border border-slate-300 px-4 py-3 font-normal"
            placeholder="Describe the role without adding details the employer has not supplied."
          />
          {state.errors?.description && (
            <span className="text-xs text-red-600">{state.errors.description}</span>
          )}
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#081426] sm:col-span-2">
          Source documentation
          <textarea
            name="sourceDocumentation"
            required
            rows={4}
            className="rounded-md border border-slate-300 px-4 py-3 font-normal"
            placeholder="Paste the official announcement text or explain where it was published."
          />
          {state.errors?.sourceDocumentation && (
            <span className="text-xs text-red-600">{state.errors.sourceDocumentation}</span>
          )}
        </label>
      </div>
      <div className="mt-7 rounded-lg bg-[#f3f4ef] p-4 text-sm leading-6 text-slate-600">
        <strong className="text-[#081426]">Review policy:</strong> Every submission enters a pending
        queue. Submission is not verification and nothing publishes automatically.
      </div>
      <button
        disabled={pending}
        className="mt-6 w-full rounded-md bg-[#081426] px-6 py-3.5 font-bold text-white disabled:opacity-50"
      >
        {pending ? 'Submitting…' : 'Submit for review'}
      </button>
    </form>
  )
}
function Field({
  name,
  label,
  type = 'text',
  placeholder,
  error,
}: {
  name: string
  label: string
  type?: string
  placeholder?: string
  error?: string
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#081426]">
      {label}
      <input
        name={name}
        type={type}
        required={name !== 'salary'}
        placeholder={placeholder}
        className="rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#7ba300]"
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}
