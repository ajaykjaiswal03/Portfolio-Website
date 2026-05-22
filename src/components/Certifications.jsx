function Certifications({ items }) {
  return (
    <section id="certifications" className="py-5 sm:py-6 lg:py-7">
      <div className="rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Certifications</h2>
            <p className="mt-2 text-sm text-[var(--muted-soft)]">Professional certifications that support your skills.</p>
          </div>
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Verified Credentials</span>
        </div>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map(item => (
            <div key={item.title} className="rounded-[1.75rem] glass-soft p-6">
              <h3 className="text-lg font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-3 text-sm text-[var(--muted-soft)]">{item.issuer}</p>
              <p className="mt-3 text-sm text-cyan-300">{item.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
