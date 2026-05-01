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

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="The tools I use to ship reliable interfaces"
          description="A compact stack keeps the build fast, the UI predictable, and the implementation easy to maintain."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {skills.map(([label, value], index) => (
          <Reveal key={label} delay={index * 0.05} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <span>{label}</span>
              <span>{value}%</span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-4xl bg-linear-to-r from-[#e27a1b] to-[#d86f15]"
                style={{ width: `${value}%` }}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}