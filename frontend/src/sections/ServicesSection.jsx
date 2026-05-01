import { motion as Motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const skills = [
  ['JavaScript', 85],
  ['React JS', 90],
  ['Vue JS', 85],
  ['TypeScript', 85],
  ['MERN Stack', 90],
  ['HTML & CSS', 89],
]

const serviceCards = [
  {
    title: 'R & D',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 stroke-[#e27a1b]" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.6 2.6L16 9.2" />
      </svg>
    ),
  },
  {
    title: 'Design',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 stroke-[#e27a1b]" strokeWidth="1.7">
        <path d="M7 20h10" />
        <path d="M9 18h6" />
        <path d="M12 3c3 0 5 2.2 5 5.2 0 2-1 3.4-2.2 4.7-.7.8-1 1.4-1 2.1h-3.6c0-.7-.3-1.3-1-2.1C8 11.6 7 10.2 7 8.2 7 5.2 9 3 12 3Z" />
      </svg>
    ),
  },
  {
    title: 'Quality',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 stroke-[#e27a1b]" strokeWidth="1.7">
        <path d="M12 3l2.3 2.1 3 .3 1.1 2.8 2.4 1.7-1 2.8.4 3-2.5 1.6-1.1 2.8-3 .2L12 21l-2.6-1.7-3-.2-1.1-2.8-2.5-1.6.4-3-1-2.8 2.4-1.7 1.1-2.8 3-.3L12 3Z" />
        <path d="m9.5 12 1.8 1.8 3.2-3.8" />
      </svg>
    ),
  },
  {
    title: 'Development',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 stroke-[#e27a1b]" strokeWidth="1.7">
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="M8 9 5 12l3 3" />
        <path d="m16 9 3 3-3 3" />
      </svg>
    ),
  },
  {
    title: 'Maintain',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 stroke-[#e27a1b]" strokeWidth="1.7">
        <path d="m14.5 4.5 5 5" />
        <path d="m3.5 20.5 6.2-1.3L20.5 8.4l-5-5L4.7 14.2 3.5 20.5Z" />
        <path d="M13 6 18 11" />
      </svg>
    ),
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="I offer a Full-cycle of Web Development Services"
              description="For more than 5 years, I have been building modern websites and full-stack experiences with a focus on clarity, performance, and cost-effective delivery."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base">
              And also, I can provide you experts if you need support for a specific technology stack or product need.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {skills.map(([label, value], index) => (
              <Reveal key={label} delay={index * 0.04}>
                <div className="max-w-2xl">
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-700 sm:text-base">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200">
                    <div className="h-1.5 rounded-full bg-[#e27a1b]" style={{ width: `${value}%` }} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-2">
          {serviceCards.map((card, index) => {
            const extraClass =
              index === 0
                ? 'sm:translate-y-8'
                : index === 1
                  ? 'lg:translate-y-4'
                  : index === 4
                    ? 'sm:col-start-2'
                    : ''

            return (
              <Reveal key={card.title} delay={index * 0.06}>
                <Motion.div
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className={`min-h-48 rounded-[28px] border border-slate-100 bg-white p-8 shadow-[0_12px_35px_rgba(15,23,42,0.08)] ${extraClass}`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f3e3d4] bg-[#fff8f2]">
                      {card.icon}
                    </div>
                    <p className="mt-10 text-2xl font-semibold text-slate-950 sm:text-[1.7rem]">{card.title}</p>
                  </div>
                </Motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}