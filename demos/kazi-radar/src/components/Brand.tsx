import Link from 'next/link'

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 font-bold tracking-tight text-[#081426]">
      <span className="grid size-9 place-items-center rounded-md bg-[#081426] text-sm text-[#b6f216]">
        KR
      </span>
      <span className="text-lg">KAZI RADAR</span>
    </Link>
  )
}
