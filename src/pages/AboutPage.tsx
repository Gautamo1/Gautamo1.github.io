import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'

const facts = [
  {
    title: 'Education',
    body: 'B.E. Computer Science and Engineering, Chandigarh University, Mohali — 2023 to 2027. Class XII (CBSE) 85%, Class X (CBSE) 91.1%.',
  },
  {
    title: 'Focus',
    body: 'AI engineering, intelligent agents, retrieval-augmented systems and reliable backend services. I enjoy the intersection of NLP research ideas and production-shaped engineering.',
  },
  {
    title: 'Approach',
    body: 'Build it, then make it provable: typed contracts, tests against real dependencies, CI on every change, dependency audits, and READMEs that state what is verified and what is not.',
  },
  {
    title: 'Beyond code',
    body: 'Second place at Hacknauts 2025 (24-hour national hackathon), Smart India Hackathon 2025 participant, Wipro TalentNext Data Science completion, and a Coursera Linear Algebra for Machine Learning certificate (BITS Pilani).',
  },
]

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">About</h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          I am Gautam Kumar, a Computer Science student who learns by shipping. Most of what you see on this site came from taking a
          project past the tutorial stage: adding tests, CI, security guards and honest documentation until the repo could survive a
          code review.
        </p>
      </header>

      <div className="mt-14 grid gap-10 sm:grid-cols-2">
        {facts.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <div className="border-t border-line pt-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{f.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-dim">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <section className="mt-16 max-w-2xl border-t border-line pt-8">
          <h2 className="font-display text-xl font-semibold text-ink">What I am looking for</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-dim">
            Internships and collaborative work where I can build AI-powered or backend-heavy systems alongside engineers who care about
            correctness. I am most useful on teams that value small, well-tested increments over big rewrites.
          </p>
          <Link to="/projects" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline">
            See the work <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </Reveal>
    </div>
  )
}