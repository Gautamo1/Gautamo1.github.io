import { describe, expect, it } from 'vitest'
import { featuredProjects, getProject, projects } from '../src/data/projects'

describe('project data integrity', () => {
  it('has unique slugs', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('orders featured projects 1..8 without gaps', () => {
    const order = featuredProjects.map((p) => p.featured)
    expect(order).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('every project links to a real Gautamo1 repository', () => {
    for (const p of projects) {
      expect(p.github).toMatch(/^https:\/\/github\.com\/Gautamo1\/[A-Za-z0-9._-]+$/)
    }
  })

  it('every project has complete card and case-study content', () => {
    for (const p of projects) {
      expect(p.title.trim().length).toBeGreaterThan(0)
      expect(p.tagline.trim().length).toBeGreaterThan(0)
      expect(p.problem.trim().length).toBeGreaterThan(0)
      expect(p.stack.length).toBeGreaterThan(0)
      expect(p.capabilities.length).toBeGreaterThan(0)
      expect(p.case.motivation.trim().length).toBeGreaterThan(0)
      expect(p.case.solution.trim().length).toBeGreaterThan(0)
      expect(p.case.architecture.trim().length).toBeGreaterThan(0)
      expect(p.case.dataFlow.trim().length).toBeGreaterThan(0)
      expect(p.case.decisions.length).toBeGreaterThan(0)
      expect(p.case.challenges.length).toBeGreaterThan(0)
      expect(p.case.testing.trim().length).toBeGreaterThan(0)
      expect(p.case.limitations.length).toBeGreaterThan(0)
    }
  })

  it('diagram edges only reference declared nodes', () => {
    for (const p of projects) {
      const ids = new Set(p.diagram.nodes.map((n) => n.id))
      expect(ids.size).toBe(p.diagram.nodes.length)
      for (const e of p.diagram.edges) {
        expect(ids.has(e.from), `${p.slug}: unknown node ${e.from}`).toBe(true)
        expect(ids.has(e.to), `${p.slug}: unknown node ${e.to}`).toBe(true)
      }
    }
  })

  it('images are local assets only when present', () => {
    for (const p of projects) {
      if (p.image) {
        expect(p.image.startsWith('/images/')).toBe(true)
        expect(p.imageAlt.trim().length).toBeGreaterThan(0)
      } else {
        expect(p.imageAlt).toBe('')
      }
    }
  })

  it('resolves projects by slug', () => {
    expect(getProject('hackrx6')?.title).toBe('HackRx6.0')
    expect(getProject('signaldesk')?.title).toBe('SignalDesk')
    expect(getProject('does-not-exist')).toBeUndefined()
  })
})