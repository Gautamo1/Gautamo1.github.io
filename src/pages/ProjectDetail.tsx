import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Github } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { featuredProjects, getProject } from '../data/projects'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { Reveal } from '../components/Reveal'
import { NotFound } from './NotFound'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{title}</h2>
      <div className="mt-4 max-w-3xl text-[15px] leading-relaxed text-dim">{children}</div>
    </section>
  )
}

export function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  if (!project) return <NotFound />

  const ordered = featuredProjects
  const idx = ordered.findIndex((p) => p.slug === project.slug)
  const prev = ordered[(idx - 1 + ordered.length) % ordered.length] ?? project
  const next = ordered[(idx + 1) % ordered.length] ?? project
  const num = String(project.featured).padStart(2, '0')

  return (
    <article className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-dim transition-colors hover:text-ink">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-accent">{num}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{project.year}</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-dim">{project.tagline}</p>
        <p className="mt-3 font-mono text-xs text-faint">{project.role}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-sm border border-line px-2 py-1 font-mono text-[10.5px] text-dim">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> View source
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
            >
              Live demo
            </a>
          )}
        </div>
      </header>

      {project.image && (
        <figure className="mt-12">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-md border border-line"
          />
        </figure>
      )}

      <Reveal>
        <Block title="Problem and motivation">
          <p>{project.case.motivation}</p>
        </Block>
      </Reveal>
      <Reveal>
        <Block title="Proposed solution">
          <p>{project.case.solution}</p>
        </Block>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">System architecture</h2>
          <div className="mt-5 max-w-4xl">
            <ArchitectureDiagram nodes={project.diagram.nodes} edges={project.diagram.edges} title={project.title} />
          </div>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-dim">{project.case.architecture}</p>
        </section>
      </Reveal>

      <Reveal>
        <Block title="Data flow">
          <p>{project.case.dataFlow}</p>
        </Block>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Technical decisions</h2>
          <dl className="mt-5 grid max-w-4xl gap-6 sm:grid-cols-2">
            {project.case.decisions.map((d) => (
              <div key={d.title} className="border-t border-line pt-4">
                <dt className="font-display text-[15px] font-semibold text-ink">{d.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-dim">{d.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Key challenges</h2>
          <dl className="mt-5 grid max-w-4xl gap-6 sm:grid-cols-2">
            {project.case.challenges.map((c) => (
              <div key={c.title} className="border-t border-line pt-4">
                <dt className="font-display text-[15px] font-semibold text-ink">{c.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-dim">{c.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <Reveal>
        <Block title="Testing and verification">
          <p>{project.case.testing}</p>
        </Block>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Known limitations</h2>
          <ul className="mt-5 max-w-3xl space-y-3">
            {project.case.limitations.map((l) => (
              <li key={l} className="flex gap-3 text-[15px] leading-relaxed text-dim">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft" />
                {l}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <nav aria-label="Project navigation" className="mt-20 flex items-center justify-between border-t border-line pt-6">
        <Link to={`/projects/${prev.slug}`} className="group inline-flex max-w-[45%] items-center gap-2 text-sm text-dim transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{prev.title}</span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group inline-flex max-w-[45%] items-center gap-2 text-sm text-dim transition-colors hover:text-ink">
          <span className="truncate">{next.title}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  )
}