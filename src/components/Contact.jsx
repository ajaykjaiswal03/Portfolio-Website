function Contact({ contact }) {
  const primaryEmail = 'ajaysudark03@gmail.com'
  const mailtoHref = `mailto:${primaryEmail}?subject=Portfolio%20Contact`

  return (
    <section id="contact" className="pb-5 pt-5 sm:pb-6 sm:pt-6 lg:pb-7 lg:pt-7">
      <div className="relative overflow-hidden rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10">
        <div className="absolute left-8 bottom-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Contact</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted-soft)] sm:text-base sm:leading-8">{contact.message}</p>
          </div>
          <a
            href={mailtoHref}
            className="relative z-10 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400"
          >
            Send Email
          </a>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10 xl:col-span-2">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Email</p>
            <a
              href={mailtoHref}
              className="mt-3 block text-sm font-semibold leading-6 text-[var(--text)] hover:text-cyan-300 sm:text-base lg:text-lg"
            >
              {primaryEmail}
            </a>
          </div>
          <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Phone</p>
            <p className="mt-3 text-base font-semibold text-[var(--text)] sm:text-lg">{contact.phone}</p>
          </div>
          <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">LinkedIn</p>
            <a href={contact.linkedin} className="mt-3 block text-base font-semibold text-[var(--text)] hover:text-cyan-300 sm:text-lg">
              Profile
            </a>
          </div>
          <div className="rounded-[1.75rem] glass-soft p-6 shadow-sm shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">GitHub</p>
            <a href={contact.github} className="mt-3 block text-base font-semibold text-[var(--text)] hover:text-cyan-300 sm:text-lg">
              Repository
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
