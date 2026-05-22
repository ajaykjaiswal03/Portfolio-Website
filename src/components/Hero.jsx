import { useState } from 'react'

function Hero({ hero, onScroll }) {
  const [imgError, setImgError] = useState(false)
  const imageUrl = hero.imageUrl || '/profile.png'

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-4 sm:pt-10 sm:pb-5 lg:pt-12">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl" aria-hidden="true" />
      <div className="absolute right-0 top-28 h-56 w-56 rounded-full bg-violet-500/12 blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
          <div className="space-y-6 rounded-[2rem] glass-card p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-[var(--border)] sm:p-8 lg:p-10 card-hover group">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/12 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
            Aspiring Web Developer
          </div>
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl md:text-6xl">
              Hi, I am <span className="text-cyan-400">{hero.name}</span>
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-[var(--muted-soft)] sm:text-base sm:leading-8">{hero.subtitle}</p>
            <p className="max-w-2xl text-sm text-[var(--muted)]">I build immersive front-end experiences, polished UI interactions, and clean responsive web products with modern design.</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.resumeUrl}
              download
              className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-[var(--text)] shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 btn-cta sm:w-auto"
            >
              Download Resume
            </a>
            <button
              onClick={() => {
                onScroll()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-cyan-500 hover:text-cyan-300 btn-cta sm:w-auto"
            >
              {hero.cta}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { label: hero.experience, name: 'Experience' },
              { label: hero.projects, name: 'Projects' },
              { label: hero.companies, name: 'Projects Done' },
              { label: hero.certifications, name: 'Certificates' }
            ].map(slot => (
              <div key={slot.name} className="rounded-[1.75rem] glass-soft p-4 text-center shadow-sm shadow-slate-950/20 stat-card sm:p-5">
                <p className="break-words text-sm font-semibold leading-snug text-[var(--text)] sm:text-base lg:text-lg">
                  {slot.label}
                </p>
                <p className="mt-2 text-[10px] tracking-[0.08em] text-[var(--muted)] sm:text-xs sm:tracking-[0.12em]">
                  {slot.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-8 h-32 w-32 rounded-full bg-cyan-500/15 blur-3xl" aria-hidden="true" />
          <div className="absolute right-6 bottom-10 h-24 w-24 rounded-full bg-violet-500/15 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] glass-card p-5 shadow-2xl shadow-slate-950/40 group-hover:scale-101 sm:p-6">
            <div className="grid gap-6">
              <div className="image-frame mx-auto aspect-square w-full max-w-[14rem] overflow-hidden rounded-full ring-1 ring-[var(--border)] bg-[var(--surface)] shadow-xl shadow-cyan-500/10 sm:max-w-[14rem] lg:max-w-[14rem]">
                {!imgError && imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={`${hero.name} profile`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full glass-soft text-4xl font-extrabold text-[var(--text)] shadow-inner sm:text-5xl">
                    {hero.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="rounded-[1.75rem] glass-soft p-6 text-left text-sm text-[var(--muted-soft)] shadow-inner">
                  <p className="text-xs uppercase tracking-[0.26em] text-cyan-300">Currently focusing on</p>
                  <p className="mt-3 text-xl font-semibold text-[var(--text)]">{hero.title}</p>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Building polished React interfaces with Tailwind CSS, responsive layouts, and modern UX.</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {['React', 'Tailwind', 'JavaScript'].map(skill => (
                    <div key={skill} className="rounded-2xl glass-soft px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)] chip-tilt">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
