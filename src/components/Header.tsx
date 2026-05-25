import { FiMoon, FiStar } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import LanguageToggle from './LanguageToggle'

function Header() {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#07020f]/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2 text-sm font-semibold text-zinc-50"
          aria-label={t.header.homeLabel}
        >
          <span className="grid size-9 place-items-center rounded-md border border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-200">
            <FiMoon aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{t.header.brand}</span>
        </a>

        <div className="hidden items-center gap-6 text-sm text-violet-100 md:flex">
          {t.header.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-zinc-300 transition hover:text-fuchsia-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-md border border-fuchsia-300/30 bg-white/5 px-3 py-2 text-sm font-semibold text-fuchsia-100 transition hover:border-fuchsia-300/60 hover:bg-fuchsia-400/10"
          >
            <FiStar aria-hidden="true" />
            <span className="hidden sm:inline">{t.header.cta}</span>
            <span className="sm:hidden">{t.header.contactShort}</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Header
