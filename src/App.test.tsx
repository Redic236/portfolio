import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('<App />', () => {
  it('renders all sections', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: '关于我' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '项目展示' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '联系方式' })).toBeInTheDocument()
  })
})
