import instagramIcon from '../assets/instagram-svgrepo-com.svg'
import linkedinIcon from '../assets/linkedin-svgrepo-com.svg'
import githubIcon from '../assets/github-svgrepo-com.svg'

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/_sourabbh/', icon: instagramIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sourabh-joshi-3b35b7292/', icon: linkedinIcon },
  { label: 'GitHub', href: 'https://github.com/11Sourabh11', icon: githubIcon },
 
]

export function FooterSection() {
  return (
    <footer className="mt-20 w-full bg-[#d97a1d] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-14">
        <p className="text-base font-medium sm:text-lg">Copyright © 2026. All rights are reserved</p>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              {link.icon ? <img src={link.icon} alt={link.label} className="h-4 w-4 brightness-0 invert" /> : link.label[0]}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}