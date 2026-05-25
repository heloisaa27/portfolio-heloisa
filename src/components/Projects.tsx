import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import { projects } from '../data/projects'
import Reveal from './ui/Reveal'

function Projects() {
  const { t } = useLanguage()
  const translatedProjects = t.projects.items as Record<
    string,
    {
      title: string
      description: string
      tags: readonly string[]
      status: string
    }
  >

  return (
    <section
      id="projetos"
      className="border-y border-white/10 bg-[#0d0516] px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
              {t.projects.title}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => {
            const projectCopy = translatedProjects[project.id] ?? project

            return (
              <Reveal key={project.id} delay={index * 90} className="h-full">
                <article className="flex h-full min-h-80 flex-col rounded-md border border-white/10 bg-white/[0.04] p-5">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <span className="rounded-md border border-fuchsia-300/20 bg-fuchsia-400/10 px-3 py-1 text-xs font-semibold text-fuchsia-100">
                      {projectCopy.status}
                    </span>
                    <div className="flex gap-2 text-zinc-400">
                      <a
                        href={project.repositoryUrl ?? '#'}
                        className="grid size-9 place-items-center rounded-md border border-white/10 bg-white/5 transition hover:text-fuchsia-200"
                        aria-label={`${t.projects.repositoryLabel} ${projectCopy.title}`}
                      >
                        <FiGithub aria-hidden="true" />
                      </a>
                      <a
                        href={project.liveUrl ?? '#'}
                        className="grid size-9 place-items-center rounded-md border border-white/10 bg-white/5 transition hover:text-fuchsia-200"
                        aria-label={`${t.projects.demoLabel} ${projectCopy.title}`}
                      >
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-50">
                    {projectCopy.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-zinc-400">
                    {projectCopy.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {projectCopy.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-violet-300/10 px-3 py-1 text-xs font-medium text-violet-100"
                      >
                        {tag}
                      </span>
                    ))}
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

export default Projects
