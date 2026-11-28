export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-name">
          Mohammed Sameer
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience" className="hide-sm">
            Experience
          </a>
          <a href="/CV-2026-Sam.pdf" target="_blank" rel="noreferrer" className="hide-sm">
            CV
          </a>
          <a href="#contact" className="btn">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
