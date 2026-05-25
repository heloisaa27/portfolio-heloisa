import { FiStar } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 sm:flex-row">
        <p>{t.footer.copyright}</p>
        <p className="inline-flex items-center gap-2 text-zinc-400">
          {t.footer.builtWith}
          <FiStar className="text-fuchsia-300" aria-hidden="true" />
        </p>
      </div>
    </footer>
  )
}

export default Footer
