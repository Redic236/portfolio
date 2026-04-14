import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero'

describe('<Hero />', () => {
  it('renders heading, subtitle and description from i18n defaults', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.getByText(/独立创作者/)).toBeInTheDocument()
  })

  it('renders avatar image with alt including name', () => {
    render(<Hero avatarUrl="/test.svg" />)
    const img = screen.getByRole('img', { name: /YUNMO/ })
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
