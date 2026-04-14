import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contact from './Contact'

describe('<Contact />', () => {
  it('renders heading and 4 contact links', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { name: '联系方式' })).toBeInTheDocument()
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(4)
  })

  it('email link uses mailto protocol', () => {
    render(<Contact />)
    const emailLink = screen.getByRole('link', { name: /Email/ })
    expect(emailLink.getAttribute('href')).toMatch(/^mailto:/)
  })

  it('external links open in new tab with noopener', () => {
    render(<Contact />)
    const github = screen.getByRole('link', { name: /GitHub/ })
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})
