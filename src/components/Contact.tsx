import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import Reveal from './ui/Reveal'

const contacts = [
  {
    id: 'email',
    href: 'mailto:heloisa.duarte.d.andrade@gmail.com',
    icon: FiMail,
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/helo%C3%ADsa-duarte-204b91291',
    icon: FiLinkedin,
  },
  {
    id: 'github',
    href: 'https://github.com/heloisaa27',
    icon: FiGithub,
  },
] as const

function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contato"
      className="border-y border-white/10 bg-[#0d0516] px-5 py-20 sm:px-8"
    >
      <Reveal>
        <div className="mx-auto grid max-w-6xl gap-8 rounded-md border border-fuchsia-300/20 bg-fuchsia-300/[0.05] p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-zinc-50 sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-zinc-300">
              {t.contact.description}
            </p>
          </div>

          <div className="flex flex-col justify-center gap-3">
            {contacts.map((contact, index) => {
              const Icon = contact.icon
              const isExternal = contact.href.startsWith('http')

              return (
                <Reveal key={contact.id} delay={index * 80}>
                  <a
                    href={contact.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="flex items-center justify-between rounded-md border border-white/10 bg-[#07020f]/70 px-4 py-3 text-zinc-100 transition hover:border-fuchsia-300/50 hover:bg-fuchsia-400/10"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="text-fuchsia-200" aria-hidden="true" />
                      {t.contact.items[contact.id]}
                    </span>
                    <FiSend className="text-violet-200" aria-hidden="true" />
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Contact
