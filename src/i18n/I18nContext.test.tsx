import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from './I18nContext'
import { useI18n } from './useI18n'

function Probe() {
  const { lang, toggle, t, format } = useI18n()
  return (
    <div>
      <p data-testid="lang">{lang}</p>
      <p data-testid="heading">{t.about.heading}</p>
      <p data-testid="format">{format('Hello {name}', { name: 'YUNMO' })}</p>
      <button onClick={toggle}>toggle</button>
    </div>
  )
}

describe('I18n', () => {
  beforeEach(() => {
    window.localStorage.clear()
    Object.defineProperty(navigator, 'language', {
      configurable: true,
      value: 'zh-CN',
    })
  })

  it('defaults to zh when browser language starts with zh', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('lang')).toHaveTextContent('zh')
    expect(screen.getByTestId('heading')).toHaveTextContent('关于我')
    expect(document.documentElement.lang).toBe('zh-CN')
  })

  it('falls back to en for non-zh browsers', () => {
    Object.defineProperty(navigator, 'language', {
      configurable: true,
      value: 'en-US',
    })
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('lang')).toHaveTextContent('en')
    expect(screen.getByTestId('heading')).toHaveTextContent('About Me')
  })

  it('toggle switches language and persists', async () => {
    const user = userEvent.setup()
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByTestId('lang')).toHaveTextContent('en')
    expect(window.localStorage.getItem('portfolio-lang')).toBe('en')
  })

  it('format interpolates placeholders', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    )
    expect(screen.getByTestId('format')).toHaveTextContent('Hello YUNMO')
  })

  it('useI18n returns default Chinese context when no Provider', () => {
    render(<Probe />)
    expect(screen.getByTestId('lang')).toHaveTextContent('zh')
    expect(screen.getByTestId('heading')).toHaveTextContent('关于我')
  })
})
