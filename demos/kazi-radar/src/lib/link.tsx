import type { AnchorHTMLAttributes } from 'react'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }

// Hash-based link so the demo works inside an iframe and on any static host.
export default function Link({ href, ...rest }: Props) {
  const external = /^(https?:|mailto:|#)/.test(href)
  return <a href={external ? href : `#${href}`} {...rest} />
}
