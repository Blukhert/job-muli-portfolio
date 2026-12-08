import { useEffect, useState } from 'react'

export const parseHash = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, search = ''] = raw.split('?')
  return { path: path || '/', query: new URLSearchParams(search) }
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash())
  useEffect(() => {
    const on = () => { setRoute(parseHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export function usePathname() {
  return useHashRoute().path
}

export function useRouter() {
  return { push: (to: string) => { window.location.hash = to } }
}
