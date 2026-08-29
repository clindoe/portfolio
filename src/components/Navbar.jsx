import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-950/85 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-base font-semibold text-gray-900 dark:text-slate-100 tracking-tight"
        >
          <span className="text-accent dark:text-teal-400">~/</span>ajmain-adil
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[13px] text-gray-500 dark:text-slate-400 hover:text-accent dark:hover:text-teal-400 transition-colors duration-200 font-medium"
              >
                <span className="text-accent/60 dark:text-teal-400/50">{String(i + 1).padStart(2, '0')}.</span>{' '}
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 border border-accent text-accent dark:border-teal-400 dark:text-teal-400 rounded-md font-medium hover:bg-accent hover:text-white dark:hover:bg-teal-400 dark:hover:text-slate-950 transition-colors duration-200"
            >
              Resume
            </a>
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            className="text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-slate-100 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-gray-100 dark:border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-gray-600 dark:text-slate-300 hover:text-accent dark:hover:text-teal-400 font-medium"
            >
              <span className="text-accent/60 dark:text-teal-400/50">{String(i + 1).padStart(2, '0')}.</span>{' '}
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent dark:text-teal-400 font-semibold"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  )
}
