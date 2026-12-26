import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ArchitectureDiagram } from './ArchitectureDiagram'

interface Props {
  project: Project
  index: number
  variant?: 'feature' | 'card'
}

function Visual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width={1200}
          height={750}
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    )
  }
  return <ArchitectureDiagram nodes={project.diagram.nodes} edges={project.diagram.edges} title={project.title} compact />
}

export function ProjectCard({ project, index, variant = 'card' }: Props) {
  const num = String(index).padStart(2, '0')

  if (variant === 'feature') {
    return (
      <article className="group grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="min-w-0 md:col-span-7">
          <Visual project={project} />
        </div>
        <div className="flex min-w-0 flex-col md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent">{num}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{project.year}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{project.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-dim">{project.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-faint">{project.problem}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.stack.map((s) => (
              <li key={s} className="rounded-sm border border-line px-2 py-1 font-mono text-[10.5px] text-dim">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-5 pt-6">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-dim transition-colors hover:text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> Source
            </a>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex flex-col border-t border-line pt-6">
      <Visual project={project} />
      <div className="mt-5 flex items-center gap-3">
        <span className="font-mono text-xs text-accent">{num}</span>
        <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-dim">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
        {project.stack.slice(0, 6).map((s) => (
          <li key={s} className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-4 pt-5">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} source on GitHub`}
          className="text-dim transition-colors hover:text-ink"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}