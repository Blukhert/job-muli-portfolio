export type ActionResult = { ok: boolean; message: string; errors?: Record<string, string> }

const KEY = 'kazi-radar-demo-user'
const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim()

// Demo only: nothing is sent anywhere. The "account" lives in this browser.
export function currentUser(): { name: string; email: string } | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

export async function submitOpportunity(form: FormData): Promise<ActionResult> {
  const required = ['organisation', 'position', 'description', 'location', 'employmentType', 'deadline', 'applicationURL', 'contactName', 'contactEmail', 'sourceDocumentation']
  const errors: Record<string, string> = {}
  for (const key of required) if (!text(form, key)) errors[key] = 'This field is required.'
  const email = text(form, 'contactEmail')
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.contactEmail = 'Enter a valid email.'
  const url = text(form, 'applicationURL')
  if (url && !/^https?:\/\//.test(url)) errors.applicationURL = 'Use a full http(s) URL.'
  if (Object.keys(errors).length) return { ok: false, message: 'Please review the highlighted fields.', errors }
  return { ok: true, message: 'Demo: submission received. In the live product it enters a review queue and never publishes automatically.' }
}

export async function signUp(form: FormData): Promise<ActionResult> {
  const name = text(form, 'name')
  const email = text(form, 'email').toLowerCase()
  const password = text(form, 'password')
  if (!name || !email || password.length < 8)
    return { ok: false, message: 'Use your name, a valid email, and at least 8 password characters.' }
  localStorage.setItem(KEY, JSON.stringify({ name, email }))
  return { ok: true, message: 'Account created. Welcome to KAZI RADAR.' }
}

export async function signIn(form: FormData): Promise<ActionResult> {
  const email = text(form, 'email').toLowerCase()
  if (!email) return { ok: false, message: 'Enter your email.' }
  localStorage.setItem(KEY, JSON.stringify({ name: email.split('@')[0], email }))
  return { ok: true, message: 'Signed in successfully.' }
}

export async function signOut(): Promise<ActionResult> {
  localStorage.removeItem(KEY)
  return { ok: true, message: 'Signed out.' }
}
