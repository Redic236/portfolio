import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import VisitorCounter from './VisitorCounter'

describe('<VisitorCounter />', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('calls /hit on first visit of session and shows count', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: 42 }),
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<VisitorCounter />)

    await waitFor(() => expect(screen.getByText('42')).toBeInTheDocument())
    expect(fetchMock).toHaveBeenCalledOnce()
    expect(fetchMock.mock.calls[0][0]).toContain('/hit/')
    expect(sessionStorage.getItem('portfolio-visitor-counted')).toBe('1')
  })

  it('calls /get when session already counted', async () => {
    sessionStorage.setItem('portfolio-visitor-counted', '1')
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: 123 }),
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<VisitorCounter />)

    await waitFor(() => expect(screen.getByText('123')).toBeInTheDocument())
    expect(fetchMock.mock.calls[0][0]).toContain('/get/')
  })

  it('renders nothing when fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')))

    const { container } = render(<VisitorCounter />)

    await waitFor(() => {
      expect(container.textContent).toBe('')
    })
  })

  it('formats large numbers with locale separators', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ value: 12345 }),
      }),
    )

    render(<VisitorCounter />)

    await waitFor(() =>
      expect(screen.getByText(/12[,.\s]345/)).toBeInTheDocument(),
    )
  })
})
