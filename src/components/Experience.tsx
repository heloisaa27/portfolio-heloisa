import { FiBriefcase, FiCheckCircle } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import { experiences } from '../data/experiences'
import Reveal from './ui/Reveal'

function Experience() {
  const { t } = useLanguage()
  const translatedExperiences = t.experience.items as Record<
    string,
    {
      role: string
      company: string
      period: string
      description: string
      highlights: readonly string[]
    }
  >

  return (
    <section id="experiencia" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
              {t.experience.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
              {t.experience.title}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 space-y-5">
          {experiences.map((experience, index) => {
            const experienceCopy =
              translatedExperiences[experience.id] ?? experience

            return (
              <Reveal key={experience.id} delay={index * 120}>
                <article className="grid gap-6 rounded-md border border-white/10 bg-[#12081d] p-5 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <div className="mb-4 grid size-11 place-items-center rounded-md bg-fuchsia-400/10 text-fuchsia-200">
                      <FiBriefcase aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-fuchsia-200">
                      {experienceCopy.period}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-zinc-50">
                      {experienceCopy.role}
                    </h3>
                    <p className="mt-1 text-zinc-400">
                      {experienceCopy.company}
                    </p>
                  </div>

                  <div>
                    <p className="leading-7 text-zinc-300">
                      {experienceCopy.description}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {experienceCopy.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-zinc-400"
                        >
                          <FiCheckCircle
                            className="mt-1 shrink-0 text-fuchsia-300"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
