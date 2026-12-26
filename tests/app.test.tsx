import { cleanup, render, screen, within } from '@testing-library/react'
import { HashRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../src/App'

function renderAt(hash: string) {
  window.location.hash = hash
  const utils = render(
    <HashRouter>
      <App />
    </HashRouter>,
  )
  return utils
}

afterEach(() => {
  cleanup()
  window.location.hash = ''
})

describe('app routing and content', () => {
  it('renders the hero on home', () => {
    renderAt('#/')
    expect(screen.getByRole('heading', { level: 1, name: 'Gautam Kumar' })).toBeInTheDocument()
    expect(screen.getByText('AI Engineering · Backend Systems · Full-Stack')).toBeInTheDocument()
  })

  it('exposes primary navigation', () => {
    renderAt('#/')
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    expect(nav).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#/projects')
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#/about')
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#/contact')
  })

  it('deep-links to a project case study', () => {
    renderAt('#/projects/signaldesk')
    expect(screen.getByRole('heading', { level: 1, name: 'SignalDesk' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Known limitations' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Architecture diagram: SignalDesk/ })).toBeInTheDocument()
  })

  it('deep-links to the HackRx6.0 case study with a diagram and project navigation', () => {
    renderAt('#/projects/hackrx6')
    expect(screen.getByRole('heading', { level: 1, name: 'HackRx6.0' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'System architecture' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Known limitations' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Architecture diagram: HackRx6.0/ })).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Project navigation' })
    expect(within(nav).getByRole('link', { name: /ElectroHub/ })).toHaveAttribute('href', '#/projects/electrohub')
    expect(within(nav).getByRole('link', { name: /SignalDesk/ })).toHaveAttribute('href', '#/projects/signaldesk')
  })

  it('lists all eight projects on the projects page', () => {
    renderAt('#/projects')
    const links = screen.getAllByRole('link', { name: /Case study/ })
    expect(links.length).toBe(8)
  })

  it('shows a not-found state for unknown routes', () => {
    renderAt('#/projects/does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })
})