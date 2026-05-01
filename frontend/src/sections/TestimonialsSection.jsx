import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const testimonials = [
  ['Vijay Sardhara', 'The result felt polished, lightweight, and easy to navigate on every screen.'],
  ['Nishi Patel', 'The spacing, hierarchy, and hover states created a premium visual feel.'],
  ['Piyush Nathani', 'The presentation stayed clean and the interactions felt smooth and deliberate.'],
  ['Hiren Gohel', 'The overall structure made the portfolio feel organized and modern.'],
]

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="Testimonials"
          description="A simple testimonial grid keeps the section readable while preserving the same visual rhythm as the rest of the page."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {testimonials.map(([name, quote], index) => (
            <Reveal key={name} delay={index * 0.06} className="rounded-4xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-4xl leading-none text-[#e27a1b]">“</p>
            <p className="mt-4 text-sm leading-7 text-slate-500">{quote}</p>
            <p className="mt-6 text-sm font-semibold text-slate-950">{name}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}