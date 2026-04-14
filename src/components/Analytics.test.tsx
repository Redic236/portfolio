import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import Analytics from './Analytics'

describe('<Analytics />', () => {
  it('renders nothing and injects no scripts when env vars are unset', () => {
    const before = document.head.querySelectorAll('script[src]').length
    const { container } = render(<Analytics />)
    expect(container.firstChild).toBeNull()
    const after = document.head.querySelectorAll('script[src]').length
    expect(after).toBe(before)
  })
})
