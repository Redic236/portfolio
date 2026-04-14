import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Projects from './Projects'
import { projects } from '../data/projects'

describe('<Projects />', () => {
  it('renders section heading', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: '项目展示' })).toBeInTheDocument()
  })

  it('renders empty state when no projects exist', () => {
    if (projects.length === 0) {
      render(<Projects />)
      expect(screen.getByText(/作品整理中/)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /联系交流/ })).toHaveAttribute(
        'href',
        '#contact',
      )
    }
  })

  it('renders one card per project with title and tags when projects present', () => {
    if (projects.length === 0) return
    render(<Projects />)
    for (const p of projects) {
      expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
      for (const tag of p.tags) {
        expect(screen.getAllByText(tag).length).toBeGreaterThan(0)
      }
    }
  })
})
