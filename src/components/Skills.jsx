function Skills({ skills }) {
  return (
    <section id="skills" className="py-5 sm:py-6 lg:py-7">
      <div className="relative overflow-hidden rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Skills</h2>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">Strong stack for frontend, backend, database, and tooling.</p>
          </div>
          <span className="relative z-10 inline-flex self-start rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-cyan-300 sm:text-sm">
            Responsive | Modern | Practical
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skills.map(group => (
            <article key={group.category} className="relative overflow-hidden rounded-[1.75rem] glass-soft p-5 shadow-sm shadow-slate-950/10 sm:p-6">
              <div className="absolute -right-6 top-6 h-24 w-24 rounded-full bg-cyan-500/5 blur-3xl" aria-hidden="true" />

              <div className="relative flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[var(--text)] sm:text-lg">{group.category}</h3>
              </div>

              <div className="relative mt-4 flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted-soft)] sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
