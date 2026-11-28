import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { otherWork } from '../data/projects'
import { Gallery } from './Gallery'

export function OtherWork() {
  const [galleryId, setGalleryId] = useState<string | null>(null)
  const open = otherWork.find((p) => p.id === galleryId)

  return (
    <section id="more" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="label">02 / Also in production</span>
          <div>
            <h2>More client work</h2>
            <p>Live for real users, so there are no demo logins here. Links go to the public sites.</p>
          </div>
        </div>

        <div className="others">
          {otherWork.map((project) => (
            <article key={project.id} className="card" data-reveal>
              <div className="card-media">
                {project.cover ? (
                  <img src={project.cover} alt={`${project.name} screenshot`}
                    style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
                    loading="lazy" decoding="async" />
                ) : (
                  <div className="card-apps" aria-label={`${project.name} components`}>
                    {project.panel?.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="card-body">
                <h3>{project.name}</h3>
                <p className="kind mono">{project.kind}</p>
                <p>{project.description}</p>
                <div className="stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="card-foot">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="link">
                      Visit site <FiArrowUpRight aria-hidden />
                    </a>
                  )}
                  {project.gallery && (
                    <button className="link" onClick={() => setGalleryId(project.id)}>
                      {project.gallery.length} screenshots
                    </button>
                  )}
                  {project.linkNote && <span className="mono" style={{ color: 'var(--faint)' }}>{project.linkNote}</span>}
                  {!project.link && !project.gallery && (
                    <span className="mono" style={{ color: 'var(--faint)' }}>Private client platform</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {open?.gallery && <Gallery title={open.name} shots={open.gallery} onClose={() => setGalleryId(null)} />}
    </section>
  )
}
