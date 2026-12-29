import { useEffect, useLayoutEffect, useState, type FormEvent } from 'react'
import { MotionConfig } from 'framer-motion'

import './styles/base.css'
import './styles/portfolio.css'
import { About } from './components/About'
import { BuildsPage } from './components/BuildsPage'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { projects, timeline, navItems } from './data/portfolioData'
import { isBuildsRoute } from './routes'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [routeHash, setRouteHash] = useState(window.location.hash)
  const isBuildsPage = isBuildsRoute(window.location.pathname, routeHash)

  useEffect(() => {
    const handleHashChange = () => setRouteHash(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [isBuildsPage])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className={`app-shell ${darkMode ? 'theme-dark' : 'theme-light'}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header
          darkMode={darkMode}
          navItems={navItems}
          onToggle={() => setDarkMode((current) => !current)}
        />

        <main id="main-content" className="page-shell">
          {isBuildsPage ? (
            <BuildsPage />
          ) : (
            <>
              <Hero />
              <Projects projects={projects} />
              <Skills />
              <About timeline={timeline} />
              <Contact submitted={submitted} onSubmit={handleSubmit} />
            </>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
