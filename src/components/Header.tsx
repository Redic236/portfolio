import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'
import { useI18n } from '../i18n/useI18n'

const navItems = [
  { href: '#hero', key: 'home' as const },
  { href: '#about', key: 'about' as const },
  { href: '#projects', key: 'projects' as const },
  { href: '#contact', key: 'contact' as const },
  { href: '#guestbook', key: 'guestbook' as const },
]

function Header() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is HTMLElement => el instanceof HTMLElement)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gunmetal-950/80 backdrop-blur-md border-b border-gunmetal-800/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="text-lg font-bold bg-gradient-to-r from-gunmetal-50 to-gunmetal-400 bg-clip-text text-transparent"
        >
          {t.brand}
        </a>

        {/* 桌面菜单 */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const id = item.href.slice(1)
            const active = activeId === id
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative text-sm font-medium transition ${
                    active ? 'text-gunmetal-50' : 'text-gunmetal-300 hover:text-gunmetal-50'
                  }`}
                >
                  {t.nav[item.key]}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-gunmetal-200 to-gunmetal-500" />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          {/* 移动端菜单按钮 */}
          <button
            type="button"
            aria-label={t.nav.toggleMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-gunmetal-700 text-gunmetal-200"
          >
            <span className="text-xl leading-none">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* 移动端下拉菜单 */}
      {menuOpen && (
        <ul className="md:hidden border-t border-gunmetal-800/60 bg-gunmetal-950/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-gunmetal-200 transition hover:text-gunmetal-50"
              >
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Header
