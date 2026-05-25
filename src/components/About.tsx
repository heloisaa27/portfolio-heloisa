import { FiCode, FiHeart, FiLayers } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import Reveal from './ui/Reveal'

const highlights = [
  {
    id: 'code',
    icon: FiCode,
  },
  {
    id: 'design',
    icon: FiLayers,
  },
  {
    id: 'details',
    icon: FiHeart,
  },
] as const

function About() {
  const { t } = useLanguage()

  return (
    <section id="sobre" className="px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal direction="left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
              {t.about.title}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120} direction="right">
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
            <p className="text-lg leading-8 text-zinc-300">
              {t.about.description}
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
        {highlights.map((item, index) => {
          const Icon = item.icon
          const copy = t.about.highlights[item.id]

          return (
            <Reveal key={item.id} delay={index * 90} className="h-full">
              <article className="h-full rounded-md border border-white/10 bg-[#12081d] p-5">
                <div className="mb-4 grid size-10 place-items-center rounded-md bg-fuchsia-400/10 text-fuchsia-200">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-50">
                  {copy.title}
                </h3>
                <p className="mt-2 leading-7 text-zinc-400">
                  {copy.description}
                </p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export default About
