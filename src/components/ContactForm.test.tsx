import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('<ContactForm />', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { href: '' },
    })
  })

  it('shows error when required fields are empty', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    await user.click(screen.getByRole('button', { name: /发送/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('请填写你的称呼')
  })

  it('rejects messages shorter than 10 chars', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    await user.type(screen.getByPlaceholderText('你叫什么'), 'YUNMO')
    await user.type(screen.getByPlaceholderText('合作 / 交流 / 其他'), 'Hi')
    await user.type(screen.getByPlaceholderText(/想说什么/), 'short')
    await user.click(screen.getByRole('button', { name: /发送/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      '内容至少 10 个字符',
    )
  })

  it('rejects invalid email format when provided', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    await user.type(screen.getByPlaceholderText('你叫什么'), 'YUNMO')
    await user.type(screen.getByPlaceholderText(/方便回复/), 'not-an-email')
    await user.type(screen.getByPlaceholderText('合作 / 交流 / 其他'), 'Hi')
    await user.type(
      screen.getByPlaceholderText(/想说什么/),
      'This is a long enough message.',
    )
    await user.click(screen.getByRole('button', { name: /发送/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent('邮箱格式不正确')
  })

  it('constructs mailto URL with encoded subject and body on valid submit', async () => {
    const user = userEvent.setup()
    const assign = vi.fn()
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        get href() {
          return ''
        },
        set href(v: string) {
          assign(v)
        },
      },
    })

    render(<ContactForm />)
    await user.type(screen.getByPlaceholderText('你叫什么'), 'YUNMO')
    await user.type(screen.getByPlaceholderText(/方便回复/), 'me@example.com')
    await user.type(screen.getByPlaceholderText('合作 / 交流 / 其他'), '合作咨询')
    await user.type(
      screen.getByPlaceholderText(/想说什么/),
      '想了解 AI 产品合作的可能性。',
    )
    await user.click(screen.getByRole('button', { name: /发送/ }))

    expect(assign).toHaveBeenCalledOnce()
    const url = assign.mock.calls[0][0] as string
    expect(url).toMatch(/^mailto:3778044457@qq\.com\?/)
    expect(url).toContain(encodeURIComponent('合作咨询'))
    expect(url).toContain(encodeURIComponent('me@example.com'))
  })
})
