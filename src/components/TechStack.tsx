import { useLanguage } from '../context/useLanguage'
import { technologyGroups } from '../data/technologies'
import Reveal from './ui/Reveal'

function TechStack() {
  const { t } = useLanguage()
  const translatedGroups = t.techStack.groups as Record<
    string,
    { title: string; description: string }
  >
  const translatedTechnologies = t.techStack.technologies as Record<
    string,
    string
  >

  return (
    <section id="stack" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
                {t.techStack.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
                {t.techStack.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-400">
              {t.techStack.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {technologyGroups.map((group) => {
            const groupCopy = translatedGroups[group.id] ?? group
            const itemLabel =
              group.technologies.length === 1
                ? t.techStack.itemSingular
                : t.techStack.itemPlural

            return (
              <div key={group.id}>
                <Reveal>
                  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-zinc-50">
                        {groupCopy.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
                        {groupCopy.description}
                      </p>
                    </div>
                    <span className="w-fit rounded-md border border-violet-200/15 bg-violet-300/10 px-3 py-1 text-xs font-medium text-violet-100">
                      {group.technologies.length} {itemLabel}
                    </span>
                  </div>
                </Reveal>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {group.technologies.map((technology, index) => {
                    const Icon = technology.icon
                    const technologyName =
                      translatedTechnologies[technology.id] ?? technology.name
                    const status = technology.statusKey
                      ? t.techStack.status[technology.statusKey]
                      : technology.status

                    return (
                      <Reveal
                        key={technology.id}
                        delay={Math.min(index * 45, 220)}
                        className="h-full"
                      >
                        <article className="group relative h-full min-h-32 overflow-hidden rounded-md border border-fuchsia-300/15 bg-[#100718] p-4 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-1 hover:border-fuchsia-300/50 hover:bg-[#170b23] hover:shadow-fuchsia-950/30">
                          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                          <div className="grid size-11 place-items-center rounded-md border border-violet-200/15 bg-violet-300/10 text-2xl text-violet-100 transition group-hover:border-fuchsia-300/40 group-hover:text-fuchsia-200">
                            <Icon aria-hidden="true" focusable="false" />
                          </div>
                          <h4 className="mt-4 text-sm font-semibold leading-5 text-zinc-50">
                            {technologyName}
                          </h4>
                          {status && (
                            <span className="mt-3 inline-flex rounded-md border border-fuchsia-300/20 bg-fuchsia-400/10 px-2 py-1 text-[11px] font-semibold text-fuchsia-100">
                              {status}
                            </span>
                          )}
                        </article>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TechStack
