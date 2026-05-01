import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="About Me"
          title="Web Developer"
          description="I'm a passionate web developer focused on building reliable, scalable, and easy-to-use web applications with clean code and thoughtful user experience."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <Reveal delay={0.05} className="rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)] sm:p-10">
          <p className="text-lg leading-8 text-slate-600">
            I build modern web solutions with Python at the core. My work combines strong backend logic,
            clear architecture, and polished interfaces so clients get applications that are both
            functional and enjoyable to use.
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Over the past few years, I have worked on web projects that require API development,
            database handling, responsive layouts, and seamless integration between frontend and backend.
            I care about writing code that is maintainable, secure, and ready to scale.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Python', 'Backend logic and automation'],
              ['APIs', 'Fast, structured, and reliable services'],
              ['UI', 'Clean interfaces with strong UX'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-[#fff9f2] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#e27a1b]">{title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-4xl border border-slate-200 bg-linear-to-br from-[#fff7ed] via-white to-[#fdf2e8] p-8 shadow-[0_18px_60px_rgba(15,23,42,0.06)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">What I focus on</p>
          <div className="mt-6 space-y-4 text-slate-700">
            {[
              'Python web applications with maintainable architecture',
              'REST APIs, authentication, and database-driven features',
              'Responsive frontends that feel modern and professional',
              'Performance, readability, and long-term code quality',
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-3xl border border-white bg-white/90 p-4 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#e27a1b]" />
                <p className="text-sm leading-6">{item}</p>
              </div>
            ))}
          </div>

          
        </Reveal>
      </div>

    </section>
  )
}