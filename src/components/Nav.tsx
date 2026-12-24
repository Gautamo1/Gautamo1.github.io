import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Download, Github, Menu, X } from 'lucide-react'

const RESUME_HREF = '/resume/Gautam-Kumar-Resume.pdf'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? 'text-ink' : 'text-dim hover:text-ink'}`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-sm">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-baseline gap-1 font-display text-lg font-bold tracking-tight text-ink" aria-label="GK. — home">
          GK<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <a
            href={RESUME_HREF}
            download
            className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong px-3 py-1.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> Resume
          </a>
          <a
            href="https://github.com/Gautamo1"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="text-dim transition-colors hover:text-ink"
          >
            <Github className="h-4.5 w-4.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `rounded-sm px-2 py-2 text-sm ${isActive ? 'text-accent' : 'text-dim'}`}>
                {l.label}
              </NavLink>
            ))}
            <a href={RESUME_HREF} download className="inline-flex items-center gap-2 rounded-sm px-2 py-2 text-sm text-ink">
              <Download className="h-4 w-4" aria-hidden="true" /> Resume (PDF)
            </a>
            <a
              href="https://github.com/Gautamo1"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-sm px-2 py-2 text-sm text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  )
}