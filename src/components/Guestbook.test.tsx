import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Guestbook from './Guestbook'

describe('<Guestbook />', () => {
  it('renders heading', () => {
    render(<Guestbook />)
    expect(screen.getByRole('heading', { name: '留言板' })).toBeInTheDocument()
  })

  it('shows setup notice when Giscus env vars are not configured', () => {
    render(<Guestbook />)
    expect(screen.getByText(/留言板待配置/)).toBeInTheDocument()
    const giscusAppLink = screen.getAllByRole('link').find((a) =>
      a.getAttribute('href')?.includes('giscus.app'),
    )
    expect(giscusAppLink).toBeDefined()
  })
})
