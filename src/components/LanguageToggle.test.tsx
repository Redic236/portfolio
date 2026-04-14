import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LanguageToggle from './LanguageToggle'
import { I18nProvider } from '../i18n/I18nContext'
// @vitest-environment jsdom

describe('<LanguageToggle />', () => {
  beforeEach(() => {
    window.localStorage.clear()
    Object.defineProperty(navigator, 'language', {
      configurable: true,
      value: 'zh-CN',
    })
  })

  it('shows EN label when in Chinese', () => {
    render(
      <I18nProvider>
        <LanguageToggle />
      </I18nProvider>,
    )
    expect(screen.getByRole('button')).toHaveTextContent('EN')
  })

  it('toggles to English on click and shows 中', async () => {
    const user = userEvent.setup()
    render(
      <I18nProvider>
        <LanguageToggle />
      </I18nProvider>,
    )
    await user.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('中')
    expect(window.localStorage.getItem('portfolio-lang')).toBe('en')
  })
})
