import { useCopy } from '../hooks/useCopy'

const EMAIL = 'samsaysag@gmail.com'

export function Contact() {
  const { copied, copy } = useCopy()

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="section-head" data-reveal style={{ marginBottom: 0 }}>
          <span className="label">05 / Contact</span>
          <div>
            <h2>Let's talk about what you're building.</h2>
            <p>Open to full-time roles and contract work. Email is the quickest way to reach me.</p>
            <div className="contact-email">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button className="copy" data-done={copied === EMAIL} onClick={() => copy(EMAIL)}>
                {copied === EMAIL ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="contact-meta">
              <a href="https://www.linkedin.com/in/sameony" target="_blank" rel="noreferrer" className="link">
                LinkedIn
              </a>
              <a href="https://github.com/Sameony" target="_blank" rel="noreferrer" className="link">
                GitHub
              </a>
              <a href="/CV-2026-Sam.pdf" target="_blank" rel="noreferrer" className="link">
                CV (PDF)
              </a>
              <a href="tel:+919717007881" className="link">
                +91 97170 07881
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
