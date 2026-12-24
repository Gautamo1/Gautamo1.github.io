import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-5 pt-24 sm:px-8">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-dim">
        That route does not exist. The project case studies and sections below are all reachable from here.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
        >
          Back home
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          All projects
        </Link>
      </div>
    </div>
  )
}