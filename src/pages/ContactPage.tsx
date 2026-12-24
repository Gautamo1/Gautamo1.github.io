import { Github, Linkedin, Mail } from 'lucide-react'

const channels = [
  {
    label: 'Email',
    value: 'kumargautam802108@gmail.com',
    href: 'mailto:kumargautam802108@gmail.com',
    icon: Mail,
    note: 'Fastest way to reach me.',
  },
  {
    label: 'GitHub',
    value: 'github.com/Gautamo1',
    href: 'https://github.com/Gautamo1',
    icon: Github,
    note: 'Source for every project on this site.',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/dev-gautamkumar',
    href: 'https://linkedin.com/in/dev-gautamkumar',
    icon: Linkedin,
    note: 'Professional profile and updates.',
  },
]

export function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Contact</h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          For internships, collaborations or questions about a project, email is best. I reply within a few days.
        </p>
      </header>

      <div className="mt-14 max-w-3xl divide-y divide-line border-y border-line">
        {channels.map((c) => {
          const Icon = c.icon
          return (
            <a
              key={c.label}
              href={c.href}
              {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="group flex items-center gap-5 py-6 transition-colors"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line text-dim transition-colors group-hover:border-accent group-hover:text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{c.label}</span>
                <span className="mt-1 block truncate text-[15px] font-medium text-ink group-hover:text-accent">{c.value}</span>
                <span className="mt-1 block text-sm text-dim">{c.note}</span>
              </span>
            </a>
          )
        })}
      </div>

      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-faint">
        For privacy, phone number and street address are intentionally not published on this page; the downloadable resume contains full
        contact details.
      </p>
    </div>
  )
}