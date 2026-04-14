import Reveal from './Reveal'
import ContactForm from './ContactForm'
import { useI18n } from '../i18n/useI18n'

interface ContactLink {
  label: string
  value: string
  href: string
  icon: string
}

const links: ContactLink[] = [
  {
    label: 'Email',
    value: '3778044457@qq.com',
    href: 'mailto:3778044457@qq.com',
    icon: '✉',
  },
  {
    label: 'GitHub',
    value: 'github.com/Redic236',
    href: 'https://github.com/Redic236',
    icon: '◆',
  },
]

function Contact() {
  const { t } = useI18n()

  return (
    <section id="contact" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal as="div" className="mb-16 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            {t.contact.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-gunmetal-50 via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            {t.contact.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gunmetal-300">
            {t.contact.description}
          </p>
        </Reveal>

        <Reveal className="mb-10">
          <ContactForm />
        </Reveal>

        <p className="mb-5 text-center text-xs uppercase tracking-widest text-gunmetal-500">
          {t.contact.orDirect}
        </p>

        <ul className="grid gap-4 sm:grid-cols-2">
          {links.map((item, i) => (
            <Reveal as="li" key={item.label} delay={i * 0.08}>
              <a
                href={item.href}
                target={item.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-gunmetal-700/60 bg-gunmetal-900/40 p-5 backdrop-blur transition hover:border-gunmetal-400/60 hover:-translate-y-0.5 hover:bg-gunmetal-800/60"
              >
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-gunmetal-700 to-gunmetal-900 text-lg font-semibold text-gunmetal-100">
                  {item.icon}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-gunmetal-400">
                    {item.label}
                  </span>
                  <span className="block truncate text-sm font-medium text-gunmetal-100 group-hover:text-gunmetal-50">
                    {item.value}
                  </span>
                </span>
                <span className="text-gunmetal-500 transition group-hover:translate-x-0.5 group-hover:text-gunmetal-200">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
