import { useEffect, useState } from 'react'
import data from './data'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme')
    if (saved) {
      setTheme(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(current => (current === 'dark' ? 'light' : 'dark'))

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <Header
        sections={data.sections}
        active={activeSection}
        onChange={setActiveSection}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8 space-y-5 sm:space-y-6">
        <Hero hero={data.hero} onScroll={() => setActiveSection('about')} />
        <About about={data.about} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience items={data.experience} />
        <Education items={data.education} />
        <Certifications items={data.certifications} />
        <Contact contact={data.contact} />
      </main>
    </div>
  )
}

export default App
