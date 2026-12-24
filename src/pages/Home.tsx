import { ArrowDown, ArrowUpRight, Download, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredProjects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const RESUME_HREF = '/resume/Gautam-Kumar-Resume.pdf'

function HeroMark() {
  // Decorative node-graph motif echoing the architecture diagrams used across the site.
  return (
    <svg viewBox="0 0 320 320" className="h-auto w-full max-w-sm" aria-hidden="true">
      <g stroke="var(--color-line-strong)" strokeWidth="1">
        <line x1="60" y1="80" x2="160" y2="80" />
        <line x1="160" y1="80" x2="260" y2="160" />
        <line x1="60" y1="80" x2="120" y2="200" />
        <line x1="120" y1="200" x2="260" y2="160" />
        <line x1="120" y1="200" x2="200" y2="260" />
        <line x1="260" y1="160" x2="200" y2="260" />
      </g>
      <g fill="var(--color-surface2)" stroke="var(--color-accent)" strokeWidth="1.5">
        <rect x="40" y="62" width="40" height="36" rx="5" />
        <rect x="140" y="62" width="40" height="36" rx="5" />
        <rect x="240" y="142" width="40" height="36" rx="5" />
        <rect x="100" y="182" width="40" height="36" rx="5" />
        <rect x="180" y="242" width="40" height="36" rx="5" />
      </g>
      <g fill="var(--color-accent)">
        <circle cx="60" cy="80" r="3" />
        <circle cx="160" cy="80" r="3" />
        <circle cx="260" cy="160" r="3" />
        <circle cx="120" cy="200" r="3" />
        <circle cx="200" cy="260" r="3" />
      </g>
    </svg>
  )
}

export function Home() {
  const [flagship, ...rest] = featuredProjects
  if (!flagship) return null

  return (
    <>
      {/* Hero */}
      <section className="grid-texture relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Gautam Kumar
            </h1>
            <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-accent">
              AI Engineering · Backend Systems · Full-Stack
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-dim sm:text-lg">
              I build intelligent systems and reliable software that solve practical problems — from RAG pipelines to bounded AI agents.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-transform hover:-translate-y-px active:translate-y-0"
              >
                View projects <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/Gautamo1"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              </a>
              <a
                href={RESUME_HREF}
                download
                className="inline-flex items-center gap-1.5 text-sm text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Resume
              </a>
            </div>
          </div>
          <div className="hidden items-center justify-center lg:col-span-5 lg:flex">
            <HeroMark />
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-8" aria-labelledby="work-heading">
        <div id="work-heading">
          <SectionHeading
            index="01"
            title="Selected work"
            lede="Seven projects, each with a case study covering architecture, technical decisions, testing and honest limits."
          />
        </div>

        <div className="mt-12">
          <Reveal>
            <ProjectCard project={flagship} index={flagship.featured} variant="feature" />
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} index={p.featured} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            All projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Expertise */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8" aria-labelledby="skills-heading">
        <div id="skills-heading">
          <SectionHeading index="02" title="Technical expertise" lede="Technologies with visible evidence in the repositories above." />
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04}>
              <div className="border-t border-line pt-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-sm border border-line bg-surface px-2.5 py-1 text-[13px] text-dim">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8" aria-labelledby="about-heading">
        <div id="about-heading">
          <SectionHeading index="03" title="About" />
        </div>
        <div className="mt-8 max-w-2xl">
          <p className="text-base leading-relaxed text-dim">
            I am a Computer Science undergraduate at Chandigarh University (2023–2027) focused on AI engineering, intelligent agents and
            retrieval systems. I like building software the unglamorous way: typed contracts, tests against real dependencies, CI on every
            change, and documentation that states what is verified and what is not.
          </p>
          <Link to="/about" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline">
            More about me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Contact band */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8" aria-labelledby="contact-heading">
        <div className="grid-texture rounded-md border border-line bg-surface px-6 py-12 sm:px-10">
          <h2 id="contact-heading" className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Have a role or a problem worth solving?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim">
            I am open to internships and collaborative projects in AI engineering and backend development.
          </p>
          <div className="mt-7">
            <a
              href="mailto:kumargautam802108@gmail.com"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-transform hover:-translate-y-px"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>
    </>
  )
}