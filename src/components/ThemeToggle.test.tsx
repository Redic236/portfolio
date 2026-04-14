import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ThemeToggle from './ThemeToggle'

describe('<ThemeToggle />', () => {
  beforeEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('defaults to dark theme and shows moon icon', () => {
    render(<ThemeToggle />)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(
      screen.getByRole('button', { name: /切换到浅色主题/ }),
    ).toBeInTheDocument()
  })

  it('toggles to light and persists to localStorage', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    const btn = screen.getByRole('button')
    await user.click(btn)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light')
    expect(
      screen.getByRole('button', { name: /切换到深色主题/ }),
    ).toBeInTheDocument()
  })

  it('toggles back to dark after two clicks', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    const btn = screen.getByRole('button')
    await user.click(btn)
    await user.click(btn)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark')
  })
})
