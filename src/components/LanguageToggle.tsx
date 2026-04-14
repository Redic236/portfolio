import { useI18n } from '../i18n/useI18n'

function LanguageToggle() {
  const { lang, toggle, t } = useI18n()
  const label = lang === 'zh' ? t.nav.toggleToEnglish : t.nav.toggleToChinese

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-10 min-w-10 items-center justify-center rounded-lg border border-gunmetal-700/60 bg-gunmetal-900/40 px-2.5 text-xs font-semibold tracking-wider text-gunmetal-200 backdrop-blur transition hover:border-gunmetal-400/60 hover:text-gunmetal-50"
    >
      {lang === 'zh' ? 'EN' : '中'}
    </button>
  )
}

export default LanguageToggle
