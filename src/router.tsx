import { useEffect, useState } from 'react'

export function useRoute() {
  const get = () => (window.location.hash.replace(/^#/, '') || '/')
  const [path, setPath] = useState(get)
  useEffect(() => {
    const on = () => { setPath(get()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

export function Link({ to, children, ...rest }: { to: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={`#${to}`} {...rest}>{children}</a>
}
