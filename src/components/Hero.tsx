import { FiChevronDown, FiDownload, FiStar } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import Reveal from './ui/Reveal'

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 px-5 py-24 text-center sm:px-8 lg:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#07020f_0%,#14071f_45%,#240b33_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-25 [background-image:linear-gradient(rgba(244,114,182,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,.12)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-md border border-fuchsia-300/30 bg-white/5 px-4 py-2 text-sm text-fuchsia-100">
            <FiStar className="text-fuchsia-300" aria-hidden="true" />
            {t.hero.badge}
            <FiStar className="text-fuchsia-300" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mx-auto mb-7 size-40 overflow-hidden rounded-[2rem] border-4 border-fuchsia-400/55 bg-fuchsia-400/10 p-1.5 shadow-2xl shadow-fuchsia-950/60 sm:size-48">
            <img
              src="/foto-portfolio.jpeg"
              alt={t.hero.photoAlt}
              className="size-full rounded-[1.55rem] object-cover object-[center_35%]"
            />
          </div>
        </Reveal>

        <Reveal delay={180}>
          <h1 className="mx-auto max-w-4xl bg-gradient-to-r from-fuchsia-300 via-violet-300 to-pink-400 bg-clip-text text-4xl font-bold tracking-normal text-transparent sm:text-6xl lg:text-7xl">
            {t.hero.name}
          </h1>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-6 text-xl text-violet-100 sm:text-2xl">
            {t.hero.role}
          </p>
        </Reveal>

        <Reveal delay={340}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-200">
            {t.hero.description}
          </p>
        </Reveal>

        <Reveal delay={420}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#projetos"
              className="inline-flex w-full items-center justify-center rounded-md bg-fuchsia-400 px-5 py-3 text-sm font-bold text-[#16051f] shadow-lg shadow-fuchsia-950/40 transition hover:bg-fuchsia-300 sm:w-auto"
            >
              {t.hero.projectsButton}
            </a>
            <a
              href="#contato"
              className="inline-flex w-full items-center justify-center rounded-md border border-fuchsia-300/30 bg-white/5 px-5 py-3 text-sm font-bold text-zinc-50 transition hover:border-fuchsia-300/60 hover:bg-fuchsia-400/10 sm:w-auto"
            >
              {t.hero.contactButton}
            </a>
            <a
              href="#"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-violet-300/30 bg-white/5 px-5 py-3 text-sm font-bold text-zinc-50 transition hover:border-violet-200/60 hover:bg-violet-400/10 sm:w-auto"
            >
              <FiDownload aria-hidden="true" />
              {t.hero.resumeButton}
            </a>
          </div>
        </Reveal>

        <Reveal delay={520}>
          <a
            href="#sobre"
            className="mx-auto mt-16 inline-flex text-fuchsia-300 transition hover:text-fuchsia-100"
            aria-label={t.hero.scrollLabel}
          >
            <FiChevronDown size={28} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
