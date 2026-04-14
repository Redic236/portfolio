import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from './About'
import { skills } from '../data/skills'

describe('<About />', () => {
  it('renders heading and all skill groups', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: '关于我' })).toBeInTheDocument()
    for (const group of skills) {
      expect(screen.getByText(group.category)).toBeInTheDocument()
      for (const item of group.items) {
        expect(screen.getByText(item)).toBeInTheDocument()
      }
    }
  })
})
