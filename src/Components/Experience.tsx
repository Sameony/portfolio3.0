import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="label">03 / Experience</span>
          <h2>Where I have worked</h2>
        </div>
        <div className="rows">
          {experience.map((entry) => (
            <div key={entry.company} data-reveal>
              <span className="mono" style={{ color: 'var(--muted)', paddingTop: 4 }}>
                {entry.period}
              </span>
              <div>
                <h3>{entry.role}</h3>
                <p className="meta">{entry.company}</p>
                <p>{entry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
