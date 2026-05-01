import { motion as Motion } from 'framer-motion'
import { Reveal } from '../components/Reveal'
import { TypingText } from '../components/TypingText'
import portraitImage from '../assets/sorabh photo.jpeg'

const softwareStack = [
  ['JS', 'JavaScript'],
  ['RE', 'React'],
  ['TS', 'TypeScript'],
  ['HT', 'HTML & CSS'],
  ['RT', 'Routing'],
  ['UI', 'Motion'],
]

export function HeroSection() {
  return (
    <section id="home" className="relative pt-10 sm:pt-14">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="max-w-4xl pt-10 sm:pt-16">
          <Reveal>
            <p className="text-lg font-semibold text-[#e27a1b] sm:text-xl">Web Developer</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Hi, I&apos;m Sourabh Joshi. A passionate Web Developer based in Indore, India.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 text-xl font-semibold text-slate-700 sm:text-2xl">
              <TypingText phrases={['Frontend Developer', 'React Developer', 'Full Stack Team Player']} />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
              I build clean, responsive websites with smooth motion, strong hierarchy, and practical interfaces that help brands look sharp and modern.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-[#e27a1b] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#cf6f17]"
              >
                View Portfolio
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:border-[#e27a1b] hover:text-[#e27a1b]"
              >
                Contact Me
              </a>
            </div>
          </Reveal>
        </div>

        <div className="space-y-8 pt-4 lg:pt-16">
          <Reveal delay={0.12}>
            <Motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[420px]"
            >
              <div className="absolute inset-6 rounded-full bg-[#e27a1b]/15 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.75rem] border border-white/70 bg-white p-3 shadow-[0_30px_90px_rgba(15,23,42,0.22)] ring-1 ring-black/5">
                <img
                  src={portraitImage}
                  alt="Sourabh Joshi portrait"
                  className="h-[420px] w-full rounded-[2.25rem] object-cover object-top"
                />
              </div>
            </Motion.div>
          </Reveal>

          <Reveal delay={0.18} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
            <div className="rounded-[28px] bg-linear-to-br from-orange-50 via-white to-amber-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">High knowledge on softwares</p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {softwareStack.map(([short, name]) => (
                  <Motion.div
                    key={name}
                    whileHover={{ y: -6, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className="flex min-h-28 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff4e8] text-sm font-black text-[#e27a1b]">
                      {short}
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{name}</p>
                  </Motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}