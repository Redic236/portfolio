import { useState } from 'react'
import type { FormEvent } from 'react'
import { useI18n } from '../i18n/useI18n'

const RECIPIENT = '3778044457@qq.com'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initial: FormState = { name: '', email: '', subject: '', message: '' }

function ContactForm() {
  const { t, format } = useI18n()
  const [form, setForm] = useState<FormState>(initial)
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof FormState) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.name.trim()) return setError(t.form.errorName)
    if (!form.subject.trim()) return setError(t.form.errorSubject)
    if (form.message.trim().length < 10) return setError(t.form.errorMessage)
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return setError(t.form.errorEmail)
    }

    setError(null)

    const fromLine = form.email
      ? format(t.form.mailFromWithEmail, { name: form.name, email: form.email })
      : format(t.form.mailFromName, { name: form.name })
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
            {t.form.nameLabel} <span className="text-red-400">*</span>
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update('name')(e.target.value)}
            placeholder={t.form.namePlaceholder}
            className={inputBase}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gunmetal-400">
            {t.form.emailLabel}
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email')(e.target.value)}
            placeholder={t.form.emailPlaceholder}
            className={inputBase}
          />
        </label>
      </div>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest text-gunmetal-400">
          {t.form.subjectLabel} <span className="text-red-400">*</span>
        </span>
        <input
          type="text"
          required
          value={form.subject}
          onChange={(e) => update('subject')(e.target.value)}
          placeholder={t.form.subjectPlaceholder}
          className={inputBase}
        />
      </label>

      <label className="mt-4 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest text-gunmetal-400">
          {t.form.messageLabel} <span className="text-red-400">*</span>
        </span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => update('message')(e.target.value)}
          placeholder={t.form.messagePlaceholder}
          className={`${inputBase} resize-y min-h-[120px]`}
        />
      </label>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-gunmetal-500">{t.form.helper}</p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gunmetal-100 to-gunmetal-300 px-6 py-3 text-sm font-semibold text-gunmetal-950 shadow-lg shadow-gunmetal-500/20 transition hover:scale-[1.02] hover:shadow-gunmetal-400/30"
        >
          {t.form.submit} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  )
}

export default ContactForm
