function About({ about }) {
  return (
    <section id="about" className="pt-3 pb-5 sm:pt-4 sm:pb-6 lg:pt-5 lg:pb-7">
      <div className="relative overflow-hidden rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="absolute -left-10 top-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">About Me</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted-soft)] sm:mt-5 sm:text-base sm:leading-8">{about.intro}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Experience</p>
              <p className="mt-3 text-3xl font-semibold text-[var(--text)]">
                {about.experienceYears > 0 ? `${about.experienceYears}+ yrs` : 'Fresher'}
              </p>
            </div>
            <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Focus</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted-soft)]">
                {about.focus.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Technologies</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.technologies.map(tool => (
                  <span key={tool} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted-soft)]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Strengths</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted-soft)]">
                {about.strengths.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
