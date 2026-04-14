import { skills } from '../data/skills'
import { useI18n } from '../i18n/useI18n'
import Reveal from './Reveal'

const categoryKey: Record<string, 'frontend' | 'backend' | 'product'> = {
  前端: 'frontend',
  后端: 'backend',
  产品工具: 'product',
}

function About() {
  const { t } = useI18n()

  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal as="div" className="mb-16 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            {t.about.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-gunmetal-50 via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            {t.about.heading}
          </h2>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-5">
          <Reveal className="md:col-span-2 space-y-4 text-gunmetal-300 leading-relaxed">
            <p>{t.about.bio1}</p>
            <p>{t.about.bio2}</p>
            <p className="text-gunmetal-400">{t.about.focus}</p>
          </Reveal>

          <div className="md:col-span-3 space-y-6">
            {skills.map((group, i) => {
              const key = categoryKey[group.category]
              const label = key ? t.about.skills[key] : group.category
              return (
                <Reveal key={group.category} delay={i * 100}>
                  <h3 className="mb-3 text-sm font-semibold tracking-wider uppercase text-gunmetal-400">
                    {label}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-gunmetal-700/60 bg-gradient-to-br from-gunmetal-800/60 to-gunmetal-900/60 px-4 py-2 text-sm font-medium text-gunmetal-100 backdrop-blur transition hover:border-gunmetal-400/60 hover:text-gunmetal-50"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
