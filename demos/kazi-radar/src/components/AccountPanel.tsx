'use client'

import { useActionState, useState } from 'react'
import { signIn, signOut, signUp, type ActionResult } from '@/lib/actions'

const initial: ActionResult = { ok: false, message: '' }
export function AccountPanel({
  user,
  onChange,
}: {
  user: { name?: string | null; email?: string | null } | null
  onChange: () => void
}) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [loginState, loginAction, loginPending] = useActionState(
    async (_: ActionResult, data: FormData) => {
      const r = await signIn(data)
      if (r.ok) onChange()
      return r
    },
    initial,
  )
  const [signupState, signupAction, signupPending] = useActionState(
    async (_: ActionResult, data: FormData) => {
      const r = await signUp(data)
      if (r.ok) onChange()
      return r
    },
    initial,
  )
  if (user)
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-9">
        <div className="flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-full bg-[#081426] text-lg font-bold text-[#b6f216]">
            {(user.name || user.email || 'KR').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#081426]">{user.name || 'KAZI RADAR member'}</h2>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {['Saved vacancies', 'Job alerts', 'Viewed opportunities'].map((x) => (
            <div key={x} className="rounded-lg bg-[#f3f4ef] p-4">
              <p className="text-2xl font-bold text-[#081426]">0</p>
              <p className="mt-1 text-xs text-slate-500">{x}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-lg border border-slate-200 p-5">
          <h3 className="font-bold text-[#081426]">Notification preferences</h3>
          <label className="mt-4 flex items-center justify-between text-sm">
            <span>Email opportunity digest</span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="mt-4 flex items-center justify-between text-sm">
            <span>Telegram reminders</span>
            <input type="checkbox" />
          </label>
        </div>
        <form
          action={async () => {
            await signOut()
            onChange()
          }}
          className="mt-6"
        >
          <button className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold">
            Sign out
          </button>
        </form>
      </div>
    )
  const state = mode === 'login' ? loginState : signupState
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
      <div className="mb-7 flex rounded-md bg-[#eef0e9] p-1">
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`flex-1 rounded px-3 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white shadow-sm' : ''}`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`flex-1 rounded px-3 py-2 text-sm font-semibold ${mode === 'signup' ? 'bg-white shadow-sm' : ''}`}
        >
          Create account
        </button>
      </div>
      {state.message && (
        <p
          className={`mb-5 rounded-md p-3 text-sm ${state.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}
        >
          {state.message}
        </p>
      )}
      <form action={mode === 'login' ? loginAction : signupAction} className="grid gap-4">
        {mode === 'signup' && (
          <label className="grid gap-2 text-sm font-semibold">
            Name
            <input
              name="name"
              required
              className="rounded-md border border-slate-300 px-4 py-3 font-normal"
            />
          </label>
        )}
        <label className="grid gap-2 text-sm font-semibold">
          Email
          <input
            name="email"
            type="email"
            required
            className="rounded-md border border-slate-300 px-4 py-3 font-normal"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Password
          <input
            name="password"
            type="password"
            minLength={8}
            required
            className="rounded-md border border-slate-300 px-4 py-3 font-normal"
          />
        </label>
        <button
          disabled={loginPending || signupPending}
          className="mt-2 rounded-md bg-[#081426] px-5 py-3 font-bold text-white"
        >
          {loginPending || signupPending
            ? 'Please wait…'
            : mode === 'login'
              ? 'Sign in'
              : 'Create free account'}
        </button>
      </form>
      <p className="mt-5 text-xs leading-5 text-slate-500">
        Accounts are optional. You can browse every public opportunity without signing in.
      </p>
    </div>
  )
}
