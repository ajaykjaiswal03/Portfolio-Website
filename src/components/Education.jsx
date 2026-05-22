function Education({ items }) {
  return (
    <section id="education" className="py-5 sm:py-6 lg:py-7">
      <div className="rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Education</h2>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">Academic background and professional training.</p>
          </div>
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Learning Journey</span>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5">
          {items.map(item => (
            <div key={item.degree} className="rounded-[1.75rem] glass-soft p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text)]">{item.degree}</h3>
                  <p className="mt-2 text-sm text-[var(--muted-soft)]">{item.institution}</p>
                </div>
                <div className="text-sm text-cyan-300">{item.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
