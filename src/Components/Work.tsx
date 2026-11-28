import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { DEMO_PASSWORD, featured, type FeaturedProject } from '../data/projects'
import { useCopy } from '../hooks/useCopy'

function Screens({ project }: { project: FeaturedProject }) {
  const [active, setActive] = useState(0)
  const shot = project.shots[active]

  return (
    <div>
      <div className="frame">
        <div className="frame-bar">
          <span className="frame-url mono">{project.host}</span>
        </div>
        <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`Open ${shot.caption} full size`}>
          <img
            className="frame-img"
          src={shot.src}
          alt={`${project.name}: ${shot.caption}`}
          width={1600}
          height={1000}
          loading="lazy"
            decoding="async"
          />
        </a>
      </div>
      <div className="shot-tabs" role="group" aria-label={`${project.name} screens`}>
        {project.shots.map((s, i) => (
          <button key={s.caption} className="shot-tab" aria-pressed={i === active} onClick={() => setActive(i)}>
            {s.caption}
          </button>
        ))}
      </div>
    </div>
  )
}

function Demo({ project }: { project: FeaturedProject }) {
  const { copied, copy } = useCopy()

  return (
    <div className="demo">
      {project.entries.map((entry) => (
        <div key={entry.label} className="demo-entry">
          <div className="demo-top">
            <span className="label">{entry.label}</span>
            <a href={entry.url} target="_blank" rel="noreferrer" className="btn btn-primary">
              Open demo <FiArrowUpRight aria-hidden />
            </a>
          </div>
          {entry.intro && <p className="demo-intro">{entry.intro}</p>}
          {entry.accounts.map((account) => (
            <div key={account.email} className="account" title={account.note}>
              <span className="account-role">{account.role}</span>
              <span className="account-email">{account.email}</span>
              <button
                className="copy"
                data-done={copied === account.email}
                onClick={() => copy(account.email)}
                aria-label={`Copy ${account.role} email`}
              >
                {copied === account.email ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      ))}
      <div className="demo-foot">
        Password for every account: <span className="mono" style={{ color: 'var(--ink)' }}>{DEMO_PASSWORD}</span>.
        Read-only, and the data resets every night.
        {project.note && <> {project.note}</>}
      </div>
    </div>
  )
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="label">01 / Selected work</span>
          <div>
            <h2>Three client systems you can sign in to</h2>
            <p>
              Each one is the production codebase, renamed and stripped of client data, deployed with seeded records.
              The login pages also list every role, so you can switch between them.
            </p>
          </div>
        </div>

        {featured.map((project, i) => (
          <article key={project.id} id={project.id} className="case" data-reveal>
            <div className="case-head">
              <span className="index mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{project.name}</h3>
              <span className="kind">{project.kind}</span>
            </div>
            <div className="case-grid">
              <Screens project={project} />
              <div>
                <p className="case-summary">{project.summary}</p>
                <ul className="built">
                  {project.built.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <Demo project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
