import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'
import { ServicesSection } from './sections/ServicesSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { ContactSection } from './sections/ContactSection'
import { FooterSection } from './sections/FooterSection'
import portraitImage from './assets/sorabh photo.jpeg'

function App() {
  const navLinks = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Services', '#services'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <div className="min-h-screen bg-[#fffdf8] text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-10 top-0 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute right-0 top-48 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-xl font-light italic tracking-wide text-slate-500">
            <img src={portraitImage} alt="Sourabh Portrait" className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
          </a>
          <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-8 text-[15px] font-medium text-slate-900 md:flex">
              {navLinks.map(([label, href]) => (
                <a key={label} href={href} className={label === 'Contact' ? 'text-[#e27a1b] transition hover:opacity-80' : 'transition hover:text-[#e27a1b]'}>
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              aria-label="Menu"
              className="flex h-12 w-12 items-center justify-center text-3xl text-slate-950 transition hover:text-[#e27a1b] md:hidden"
            >
              ×
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  )
}

export default App
