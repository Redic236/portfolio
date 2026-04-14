import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Projects from './Projects'
import { projects } from '../data/projects'

describe('<Projects />', () => {
  it('renders section heading', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: '项目展示' })).toBeInTheDocument()
  })

  it('renders one card per project with title and tags', () => {
    render(<Projects />)
    for (const p of projects) {
      expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
      for (const tag of p.tags) {
        expect(screen.getAllByText(tag).length).toBeGreaterThan(0)
      }
    }
  })

  it('lazy-loads project images', () => {
    render(<Projects />)
    const imgs = screen.getAllByRole('img')
    expect(imgs.length).toBe(projects.length)
    imgs.forEach((img) => expect(img).toHaveAttribute('loading', 'lazy'))
  })
})
