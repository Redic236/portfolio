import { useState } from 'react'
import type { FormEvent } from 'react'

const RECIPIENT = '3778044457@qq.com'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initial: FormState = { name: '', email: '', subject: '', message: '' }

function ContactForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof FormState) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.name.trim()) return setError('请填写你的称呼')
    if (!form.subject.trim()) return setError('请填写主题')
    if (form.message.trim().length < 10) return setError('内容至少 10 个字符')
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return setError('邮箱格式不正确')
    }

    setError(null)

    const fromLine = form.email
      ? `来自：${form.name} <${form.email}>`
      : `来自：${form.name}`
    const body = `${form.message}\n\n—\n${fromLine}`

    const mailto = `mailto:${RECIPIENT}?subject=${encodeURIComponent(
      form.subject,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
  }

  const inputBase =
    'w-full rounded-lg border border-gunmetal-700/60 bg-gunmetal-900/40 px-4 py-3 text-sm text-gunmetal-100 placeholder:text-gunmetal-500 backdrop-blur transition focus:border-gunmetal-400/60 focus:outline-none focus:ring-2 focus:ring-gunmetal-500/30'

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gunmetal-700/60 bg-gunmetal-900/30 p-6 sm:p-8 backdrop-blur"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gunmetal-400">
            称呼 <span className="text-red-400">*</span>
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update('name')(e.target.value)}
            placeholder="你叫什么"
            className={inputBase}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gunmetal-400">
            邮箱（选填）
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email')(e.target.value)}
            placeholder="方便回复（可留空）"
            className={inputBase}
          />
        </label>
      </div>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest text-gunmetal-400">
          主题 <span className="text-red-400">*</span>
        </span>
        <input
          type="text"
          required
          value={form.subject}
          onChange={(e) => update('subject')(e.target.value)}
          placeholder="合作 / 交流 / 其他"
          className={inputBase}
        />
      </label>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest text-gunmetal-400">
          内容 <span className="text-red-400">*</span>
        </span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => update('message')(e.target.value)}
          placeholder="想说什么都可以..."
          className={`${inputBase} resize-y min-h-[120px]`}
        />
      </label>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-gunmetal-500">
          提交后将打开你本地邮件客户端，内容已预填好，确认无误直接发送即可。
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gunmetal-100 to-gunmetal-300 px-6 py-3 text-sm font-semibold text-gunmetal-950 shadow-lg shadow-gunmetal-500/20 transition hover:scale-[1.02] hover:shadow-gunmetal-400/30"
        >
          发送 <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  )
}

export default ContactForm
