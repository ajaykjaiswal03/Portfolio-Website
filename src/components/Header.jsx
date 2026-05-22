import { useState } from 'react'

function Header({ sections, active, onChange, theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const goToSection = sectionId => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    onChange(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)] backdrop-blur-2xl transition-colors duration-300">
      <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <button
              onClick={() => setIsMenuOpen(current => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] text-[var(--text)] hover:bg-[var(--surface-muted)] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              <span className="flex flex-col gap-1.5">
                <span className="h-0.5 w-5 rounded bg-current" />
                <span className="h-0.5 w-5 rounded bg-current" />
                <span className="h-0.5 w-5 rounded bg-current" />
              </span>
            </button>

            <button
              onClick={() => goToSection('home')}
              className="flex min-w-0 items-center gap-2 text-left text-sm font-semibold text-[var(--text)] sm:text-base"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-300/30 sm:h-10 sm:w-10">
                AJ
              </span>
              <span className="truncate">Ajay Kumar Jaiswal</span>
            </button>
          </div>

          <nav className="ml-auto hidden items-center justify-center gap-2 lg:flex">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => goToSection(section.id)}
                className={`rounded-full px-3 py-2 text-center text-sm font-medium transition ${
                  active === section.id
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <button
            onClick={toggleTheme}
            className="ml-auto rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-1.5 text-xs text-[var(--text)] hover:bg-[var(--surface-muted)] sm:px-4 sm:py-2 sm:text-sm lg:ml-3"
          >
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            <span className="sm:hidden">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        {isMenuOpen && (
          <nav id="mobile-nav-menu" className="mt-3 grid grid-cols-2 gap-2 lg:hidden">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => goToSection(section.id)}
                className={`rounded-full px-3 py-2 text-center text-sm font-medium transition ${
                  active === section.id
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
