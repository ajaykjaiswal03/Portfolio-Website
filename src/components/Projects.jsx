function Projects({ projects }) {
  return (
    <section id="projects" className="py-5 sm:py-6 lg:py-7">
      <div className="rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Featured Projects</h2>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">Real web apps built for performance, UX, and conversion.</p>
          </div>
          <a href="#contact" className="self-start rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            View All
          </a>
        </div>
        <div className="mt-8 grid gap-4 sm:gap-5 xl:grid-cols-3">
          {projects.map(project => (
            <article key={project.name} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] glass-soft p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/70 hover:bg-[var(--surface)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold leading-tight text-[var(--text)] sm:text-xl">{project.name}</h3>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-300">Project</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--text)]/90">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <span key={tool} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted-soft)]">
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href={project.github} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] hover:border-cyan-500 hover:text-cyan-300">
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
