function Experience({ items }) {
  return (
    <section id="experience" className="py-5 sm:py-6 lg:py-7">
      <div className="relative overflow-hidden rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="absolute right-8 top-10 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Experience</h2>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">Professional roles and key responsibilities.</p>
          </div>
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Career Growth</span>
        </div>

        <div className="mt-8 space-y-4 sm:space-y-5">
          {items.map(item => (
            <article key={item.company} className="relative overflow-hidden rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10 transition duration-300 hover:-translate-y-0.5">
              <div className="absolute left-0 top-0 h-full w-1 bg-cyan-500/30" aria-hidden="true" />
              <div className="relative pl-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text)]">{item.role}</h3>
                    <p className="text-sm text-[var(--muted-soft)]">{item.company}</p>
                  </div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">{item.duration}</p>
                </div>
                <ul className="mt-4 space-y-2 text-[var(--muted-soft)]">
                  {item.responsibilities.map(line => (
                    <li key={line} className="flex gap-3 text-sm">
                      <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
