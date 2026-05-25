import type { Language } from '../data/translations'
import { useLanguage } from '../context/useLanguage'

const languageOptions: Language[] = ['pt', 'en']

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className="inline-flex rounded-md border border-fuchsia-300/25 bg-white/5 p-1 text-xs font-semibold text-zinc-400"
      aria-label={t.languageToggle.label}
    >
      {languageOptions.map((option) => {
        const isActive = option === language

        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            className={`rounded px-2.5 py-1 transition ${
              isActive
                ? 'bg-fuchsia-300 text-[#17051f] shadow-sm shadow-fuchsia-950/40'
                : 'hover:bg-fuchsia-300/10 hover:text-fuchsia-100'
            }`}
            aria-pressed={isActive}
          >
            {t.languageToggle[option]}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageToggle
