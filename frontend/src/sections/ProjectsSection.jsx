import { motion as Motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const projects = [
  {
    name: 'Monfolio',
    type: 'Brand website',
    summary: 'A minimal portfolio concept with strong spacing, section rhythm, and hover depth.',
    tags: ['React', 'UI', 'Motion'],
  },
  {
    name: 'Studio Grid',
    type: 'Agency landing page',
    summary: 'A conversion-focused layout built around cards, gradients, and clean typography.',
    tags: ['Tailwind', 'Responsive', 'Cards'],
  },
  {
    name: 'Nova Panel',
    type: 'Dashboard interface',
    summary: 'A calm, structured data view that keeps content readable across devices.',
    tags: ['Dashboard', 'UX', 'React'],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Portfolio"
          title="Each project is a unique piece of development"
          description="Card-led project previews keep the page easy to scan while still feeling premium and interactive."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.08}>
            <Motion.article
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                className="group flex h-full flex-col overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            >
              <div className="h-44 bg-linear-to-br from-orange-50 via-white to-amber-50 p-6">
                <div className="flex h-full items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#e27a1b]">{project.type}</p>
                    <h3 className="mt-2 text-2xl font-black text-slate-950">{project.name}</h3>
                  </div>
                  <div className="h-14 w-14 rounded-2xl border border-slate-200 bg-white shadow-sm" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm leading-7 text-slate-500">{project.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:border-[#e27a1b] hover:text-[#e27a1b]"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-full bg-[#e27a1b] px-4 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#cf6f17]"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </Motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}