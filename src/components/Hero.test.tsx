import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero'

describe('<Hero />', () => {
  it('renders default heading, subtitle and description', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.getByText(/独立创作者/)).toBeInTheDocument()
  })

  it('renders custom props', () => {
    render(
      <Hero
        name="Alice"
        title="Frontend Engineer"
        description="Hello world"
        avatarUrl="/test.svg"
      />,
    )
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Frontend Engineer')).toBeInTheDocument()
    expect(screen.getByText('Hello world')).toBeInTheDocument()
    const img = screen.getByRole('img', { name: /Alice/ })
    expect(img).toHaveAttribute('src', '/test.svg')
  })

  it('provides CTA links to projects and contact', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /查看作品/ })).toHaveAttribute(
      'href',
      '#projects',
    )
    expect(screen.getByRole('link', { name: /联系我/ })).toHaveAttribute(
      'href',
      '#contact',
    )
  })
})
