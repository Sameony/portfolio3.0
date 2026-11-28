import { FiArrowRight } from 'react-icons/fi'
import { featured } from '../data/projects'

const facts = [
  { label: 'Experience', value: '4.5+ years' },
  { label: 'Shipped', value: '10 production systems' },
  { label: 'Most recent', value: 'Lead Engineer, The IT Cart' },
  { label: 'Based in', value: 'Noida, India' },
]

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="label">Full-stack engineer</p>
            <h1>I build the software that runs warehouses, dealerships and delivery fleets.</h1>
            <p className="hero-lede">
              Over four years of shipping React, Node and React Native products for clients in Canada, Australia and
              India, from the database schema to the servers they run on. Three of them are live below, and you can
              sign in to each one.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                Try the live demos
              </a>
              <a href="/CV-2026-Sam.pdf" target="_blank" rel="noreferrer" className="btn">
                Download CV
              </a>
            </div>
          </div>

          <div className="live-panel">
            <div className="live-head">
              <span className="label">
                <span className="live-dot" aria-hidden />
                Live demos
              </span>
              <span className="mono" style={{ color: 'var(--faint)' }}>
                reset nightly
              </span>
            </div>
            {featured.map((project) => (
              <a key={project.id} href={`#${project.id}`} className="live-row">
                <strong>{project.name}</strong>
                <FiArrowRight className="arrow" aria-hidden />
                <span className="mono" style={{ color: 'var(--muted)' }}>
                  {project.kind}
                </span>
              </a>
            ))}
            <div className="live-foot">Real codebases, rebranded, running on seeded data. Every role has a login.</div>
          </div>
        </div>

        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
