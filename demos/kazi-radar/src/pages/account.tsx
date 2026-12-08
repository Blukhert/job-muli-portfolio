import { useState } from 'react'
import { AccountPanel } from '@/components/AccountPanel'
import { currentUser } from '@/lib/actions'

export default function AccountPage() {
  const [user, setUser] = useState(currentUser())
  return (
    <main className="mx-auto grid max-w-5xl gap-10 px-5 py-14 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#668a00]">Your radar</p>
        <h1 className="mt-3 text-4xl font-extrabold text-[#081426]">Keep track of what matters.</h1>
        <p className="mt-5 leading-7 text-slate-600">
          Save vacancies, set category and location preferences, and manage alerts. Browsing remains
          open to everyone.
        </p>
      </div>
      <AccountPanel user={user} onChange={() => setUser(currentUser())} />
    </main>
  )
}
