export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Light mode glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 dark:hidden"
        style={{
          background: 'radial-gradient(60% 50% at 50% 0%, rgba(13, 148, 136, 0.08), transparent 70%)',
        }}
      />

      {/* Dark mode: grid + glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 20%, black 40%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 20%, black 40%, transparent 90%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden dark:block"
        style={{
          background: 'radial-gradient(55% 45% at 50% 0%, rgba(45, 212, 191, 0.14), transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-3xl">
          <p className="font-mono text-sm text-accent dark:text-teal-400 mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-teal-400 animate-pulse" />
            Open to full-time roles · Graduating Jan 2027
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-slate-100 leading-tight tracking-tight mb-6">
            Md Ajmain Adil
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 dark:text-slate-400 font-light mb-4 leading-relaxed">
            CS Student at Rutgers turning data into decisions.<br className="hidden md:block" />
            Building ML pipelines, analytics dashboards, and full-stack applications.
          </p>

          <p className="font-mono text-sm text-gray-400 dark:text-slate-500 mb-10">
            B.S. Computer Science · GPA 3.7 · Expected Jan 2027
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-accent dark:bg-teal-400 text-white dark:text-slate-950 rounded-md font-medium hover:bg-teal-700 dark:hover:bg-teal-300 transition-colors duration-200 text-sm"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-300 rounded-md font-medium hover:border-accent hover:text-accent dark:hover:border-teal-400 dark:hover:text-teal-400 transition-colors duration-200 text-sm"
            >
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-6 mt-10">
            <a
              href="https://github.com/mdajmain"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-slate-500 hover:text-gray-900 dark:hover:text-teal-400 transition-colors duration-200"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/md-ajmain-adil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-slate-500 hover:text-accent dark:hover:text-teal-400 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="mailto:mdajmainadil77@gmail.com"
              className="text-gray-400 dark:text-slate-500 hover:text-accent dark:hover:text-teal-400 transition-colors duration-200"
              aria-label="Email"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
