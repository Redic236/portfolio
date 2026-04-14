import { useI18n } from '../i18n/useI18n'
import VisitorCounter from './VisitorCounter'

function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gunmetal-800/60 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gunmetal-400 md:flex-row">
        <p>© {year} YUNMO. {t.footer.rights}.</p>

        <VisitorCounter />

        <p>
          {t.footer.builtWith}{' '}
          <span className="bg-gradient-to-r from-gunmetal-100 to-gunmetal-400 bg-clip-text text-transparent font-medium">
            React · TypeScript · Tailwind
          </span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
