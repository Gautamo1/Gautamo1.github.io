import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="hairline-t mt-24">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-ink">
              Gautam Kumar<span className="text-accent">.</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-dim">
              AI engineering, backend systems and full-stack development. Building intelligent systems that solve practical problems.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            <Link to="/projects" className="text-dim transition-colors hover:text-ink">Projects</Link>
            <Link to="/about" className="text-dim transition-colors hover:text-ink">About</Link>
            <Link to="/contact" className="text-dim transition-colors hover:text-ink">Contact</Link>
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href="mailto:kumargautam802108@gmail.com"
              className="inline-flex items-center gap-2 text-dim transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Email
            </a>
            <a
              href="https://github.com/Gautamo1"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-dim transition-colors hover:text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/dev-gautamkumar"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-dim transition-colors hover:text-ink"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gautam Kumar. Built with React, TypeScript, Vite and Tailwind CSS.</p>
          <p className="font-mono">Deployed on GitHub Pages via GitHub Actions</p>
        </div>
      </div>
    </footer>
  )
}