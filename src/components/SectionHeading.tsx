import type { ReactNode } from 'react'

interface Props {
  index: string
  title: string
  lede?: string
  children?: ReactNode
}

export function SectionHeading({ index, title, lede }: Props) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      </div>
      {lede && <p className="mt-4 text-base leading-relaxed text-dim">{lede}</p>}
    </div>
  )
}