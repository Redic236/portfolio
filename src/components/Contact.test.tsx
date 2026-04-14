import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contact from './Contact'

describe('<Contact />', () => {
  it('renders heading, contact form and 2 contact links', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { name: '联系方式' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /发送/ })).toBeInTheDocument()
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(2)
  })

  it('email link uses mailto protocol with correct address', () => {
    render(<Contact />)
    const emailLink = screen.getByRole('link', { name: /Email/ })
    expect(emailLink.getAttribute('href')).toBe('mailto:3778044457@qq.com')
  })

  it('GitHub link opens in new tab with noopener', () => {
    render(<Contact />)
    const github = screen.getByRole('link', { name: /GitHub/ })
    expect(github).toHaveAttribute('href', 'https://github.com/Redic236')
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})
