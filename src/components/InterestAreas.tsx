import type { IconType } from 'react-icons'
import { FiCompass, FiMonitor, FiShield, FiTerminal } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import Reveal from './ui/Reveal'

const interestAreas = [
  {
    id: 'fullStack',
    icon: 'terminal',
  },
  {
    id: 'uiux',
    icon: 'monitor',
  },
  {
    id: 'quality',
    icon: 'shield',
  },
  {
    id: 'creativeProducts',
    icon: 'compass',
  },
] as const

const icons: Record<string, IconType> = {
  terminal: FiTerminal,
  monitor: FiMonitor,
  shield: FiShield,
  compass: FiCompass,
}

function InterestAreas() {
  const { t } = useLanguage()

  return (
    <section
      id="areas"
      className="border-y border-white/10 bg-[#0d0516] px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
              {t.interestAreas.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
              {t.interestAreas.title}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interestAreas.map((area, index) => {
            const Icon = icons[area.icon]
            const copy = t.interestAreas.items[area.id]

            return (
              <Reveal key={area.id} delay={index * 80} className="h-full">
                <article className="h-full rounded-md border border-violet-200/10 bg-white/[0.04] p-5 transition hover:border-fuchsia-300/40 hover:bg-fuchsia-300/[0.06]">
                  <div className="mb-5 grid size-11 place-items-center rounded-md border border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-200">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-50">
                    {copy.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {copy.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default InterestAreas
