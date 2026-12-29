import { header } from '../data/portfolioData';
import { isBuildsRoute, withHashRoute } from '../routes'

type HeaderProps = {
  darkMode: boolean
  onToggle: () => void
  navItems: string[]
}

export function Header({ darkMode, onToggle, navItems }: HeaderProps) {
  const isBuildsPage = isBuildsRoute(window.location.pathname, window.location.hash)

  return (
    <header className="topbar">
      <a className="brand-wrap" href={isBuildsPage ? withHashRoute('') : '#top'}>
        <span className="brand-mark" aria-hidden="true">JP</span>
        <span>{header.brand}</span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item}
            href={
              isBuildsPage
                ? withHashRoute(item.toLowerCase())
                : `#${item.toLowerCase()}`
            }
          >
            {item}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="theme-toggle"
        aria-pressed={darkMode}
        aria-label={`Switch to ${darkMode ? 'light' : 'dark'} color theme`}
        onClick={onToggle}
      >
        {darkMode ? header.toggle.dark : header.toggle.light}
      </button>
    </header>
  )
}
