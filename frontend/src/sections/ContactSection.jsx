import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const contactItems = [
  {
    title: 'Location',
    value: 'Indore, M.P, India',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 stroke-[#e27a1b]" strokeWidth="1.8">
        <path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    ),
  },
  {
    title: 'Phone',
    value: '+91 6266287021',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 stroke-[#e27a1b]" strokeWidth="1.8">
        <path d="M5.5 4.5 9 8l-2 2c1.6 3 4 5.4 7 7l2-2 3.5 3.5c.8.8.8 2.1 0 2.9l-1.4 1.4c-.7.7-1.7 1-2.7.9C9.9 23.1 1 14.1 1.2 5.1c0-1 .3-2 1-2.7L3.6 1c.8-.8 2.1-.8 2.9 0Z" />
      </svg>
    ),
  },
  {
    title: 'Mail',
    value: 'sourabhjoshi2906@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 stroke-[#e27a1b]" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4.5 7.5 7.5 6 7.5-6" />
      </svg>
    ),
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Feel free to contact me if any assistance is needed in the future"
          description="Quick contact details are set up below so it stays easy to reach out without cluttering the page."
          align="center"
        />
      </Reveal>

      <Reveal delay={0.05} className="mt-12">
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
            {contactItems.map((item) => (
              <div key={item.title} className="flex items-center gap-5 rounded-4xl bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-100 bg-white shadow-sm">
                {item.icon}
              </div>
              <div>
                <p className="text-lg font-bold text-slate-950">{item.title}</p>
                <p className="mt-1 text-base text-slate-500">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}