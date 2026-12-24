import { featuredProjects } from '../data/projects'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'

export function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Projects</h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          Every project below is public with its source. Open a case study for the architecture, the decisions behind it, how it is tested,
          and what it deliberately does not do.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.05}>
            <ProjectCard project={p} index={p.featured} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}