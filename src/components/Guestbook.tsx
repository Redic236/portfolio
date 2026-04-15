import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/useI18n'
import { useTheme } from '../hooks/useTheme'
import Reveal from './Reveal'

const GISCUS_SRC = 'https://giscus.app/client.js'

interface GiscusConfig {
  repo: string
  repoId: string
  category: string
  categoryId: string
}

function readConfig(): GiscusConfig | null {
  const repo = import.meta.env.VITE_GISCUS_REPO
  const repoId = import.meta.env.VITE_GISCUS_REPO_ID
  const category = import.meta.env.VITE_GISCUS_CATEGORY
  const categoryId = import.meta.env.VITE_GISCUS_CATEGORY_ID
  if (!repo || !repoId || !category || !categoryId) return null
  return { repo, repoId, category, categoryId }
}

function GiscusEmbed({ config }: { config: GiscusConfig }) {
  const { lang } = useI18n()
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement | null>(null)

  // 挂载 / 配置变化时重建 script（Giscus 不支持热替换属性）
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.innerHTML = ''

    const script = document.createElement('script')
    script.src = GISCUS_SRC
    script.async = true
    script.crossOrigin = 'anonymous'
    script.setAttribute('data-repo', config.repo)
    script.setAttribute('data-repo-id', config.repoId)
    script.setAttribute('data-category', config.category)
    script.setAttribute('data-category-id', config.categoryId)
    script.setAttribute('data-mapping', 'pathname')
    script.setAttribute('data-strict', '0')
    script.setAttribute('data-reactions-enabled', '1')
    script.setAttribute('data-emit-metadata', '0')
    script.setAttribute('data-input-position', 'top')
    script.setAttribute('data-theme', theme === 'dark' ? 'dark_dimmed' : 'light')
    script.setAttribute('data-lang', lang === 'zh' ? 'zh-CN' : 'en')
    script.setAttribute('data-loading', 'lazy')
    el.appendChild(script)
  }, [config, lang, theme])

  return <div ref={containerRef} className="giscus-container min-h-40" />
}

function SetupNotice() {
  const { t } = useI18n()
  return (
    <div className="rounded-2xl border border-dashed border-gunmetal-700/60 bg-gunmetal-900/30 p-8 backdrop-blur">
      <h3 className="text-lg font-semibold bg-gradient-to-r from-gunmetal-50 to-gunmetal-400 bg-clip-text text-transparent">
        {t.guestbook.setupTitle}
      </h3>
      <p className="mt-3 text-sm text-gunmetal-300">{t.guestbook.setupIntro}</p>
      <ol className="mt-4 space-y-2 text-sm text-gunmetal-300 list-decimal list-inside">
        <li>{t.guestbook.setupStep1}</li>
        <li>{t.guestbook.setupStep2}</li>
        <li>
          <span>{t.guestbook.setupStep3.split(': ')[0]}: </span>
          <a
            className="text-gunmetal-100 underline hover:text-gunmetal-50"
            href="https://github.com/apps/giscus"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/apps/giscus
          </a>
        </li>
        <li>
          <span>{t.guestbook.setupStep4.split(' ')[0]} </span>
          <a
            className="text-gunmetal-100 underline hover:text-gunmetal-50"
            href="https://giscus.app/zh-CN"
            target="_blank"
            rel="noopener noreferrer"
          >
            giscus.app
          </a>
          <span> {t.guestbook.setupStep4.split('访问 ')[1] ?? ''}</span>
        </li>
        <li>{t.guestbook.setupStep5}</li>
      </ol>
    </div>
  )
}

function Guestbook() {
  const { t } = useI18n()
  const config = readConfig()

  return (
    <section id="guestbook" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal as="div" className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium tracking-widest uppercase text-gunmetal-400">
            {t.guestbook.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-gunmetal-50 via-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent">
            {t.guestbook.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gunmetal-300">
            {t.guestbook.description}
          </p>
        </Reveal>

        <Reveal>{config ? <GiscusEmbed config={config} /> : <SetupNotice />}</Reveal>
      </div>
    </section>
  )
}

export default Guestbook
